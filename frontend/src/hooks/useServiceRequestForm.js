import { useMemo, useState } from 'react';
import { getActiveServices, getHomepageServices } from '../data/services';
import {
  REQUEST_LIMITS,
  attachmentProblem,
  emptyServiceRequest,
  validateRequestStep,
} from '../data/serviceRequest';
import { buildServiceRequestPayload, serviceRequestBackendReady, submitServiceRequest } from '../services/serviceRequestApi';

function mergeFiles(current, incoming) {
  const next = [...current];
  let error = '';
  incoming.forEach((file) => {
    if (next.length >= REQUEST_LIMITS.maxFiles) {
      error = error || 'serviceRequest.errors.tooManyFiles';
      return;
    }
    const problem = attachmentProblem(file);
    if (problem) {
      error = error || problem;
      return;
    }
    next.push({
      id: `${file.name}-${file.size}-${file.lastModified}-${next.length}`,
      file,
      name: file.name,
      size: file.size,
      type: file.type,
    });
  });
  return { files: next, error };
}

export function useServiceRequestForm(preselectedId, locale) {
  const services = useMemo(() => {
    const base = getHomepageServices();
    if (!preselectedId || preselectedId === 'general' || base.some((item) => item.id === preselectedId)) {
      return base;
    }
    const extra = getActiveServices().find((item) => item.id === preselectedId);
    return extra ? [extra, ...base] : base;
  }, [preselectedId]);

  const [step, setStep] = useState(0);
  const [reached, setReached] = useState(0);
  const [values, setValues] = useState(() => {
    const selected = services.some((item) => item.id === preselectedId) ? [preselectedId] : [];
    return { ...emptyServiceRequest(), serviceIds: selected };
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('editing');
  const [submitting, setSubmitting] = useState(false);

  function clearError(name) {
    setErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
  }

  function setField(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
    clearError(name);
    if (name === 'email' || name === 'phone') clearError('contactChannel');
  }

  function toggleService(id) {
    setValues((current) => {
      const selected = current.serviceIds.includes(id);
      return {
        ...current,
        serviceIds: selected
          ? current.serviceIds.filter((item) => item !== id)
          : [...current.serviceIds, id],
      };
    });
    clearError('services');
  }

  function toggleCustom() {
    setValues((current) => ({ ...current, customProject: !current.customProject }));
    clearError('services');
  }

  function addAttachments(fileList) {
    const incoming = [...fileList];
    let error = '';
    setValues((current) => {
      const result = mergeFiles(current.attachments, incoming);
      error = result.error;
      return { ...current, attachments: result.files };
    });
    setErrors((current) => {
      const next = { ...current };
      if (error) next.attachments = error;
      else delete next.attachments;
      return next;
    });
  }

  function removeAttachment(id) {
    setValues((current) => ({
      ...current,
      attachments: current.attachments.filter((item) => item.id !== id),
    }));
    clearError('attachments');
  }

  function goTo(index) {
    if (index < 0 || index > reached || index === step || status === 'preview') return;
    setErrors({});
    setStep(index);
  }

  function back() {
    setErrors({});
    setStatus('editing');
    setStep((current) => Math.max(0, current - 1));
  }

  function next() {
    const stepErrors = validateRequestStep(step, values);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    const following = Math.min(step + 1, 3);
    setErrors({});
    setReached((current) => Math.max(current, following));
    setStep(following);
  }

  async function submit() {
    if (submitting || status === 'preview') return;
    const stepErrors = validateRequestStep(3, values);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setSubmitting(true);
    setErrors({});
    try {
      if (!serviceRequestBackendReady) {
        setStatus('preview');
        return;
      }
      await submitServiceRequest(buildServiceRequestPayload(values, locale));
      setStatus('preview');
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  function editAgain() {
    setStatus('editing');
    setStep(3);
  }

  return {
    services,
    step,
    reached,
    values,
    errors,
    status,
    submitting,
    setField,
    toggleService,
    toggleCustom,
    addAttachments,
    removeAttachment,
    goTo,
    back,
    next,
    submit,
    editAgain,
  };
}
