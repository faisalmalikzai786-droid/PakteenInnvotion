/**
 * Service request options and validation.
 * Budget ranges are inquiry categories, not approved service prices.
 */

export const REQUEST_LIMITS = {
  maxFileBytes: 10 * 1024 * 1024,
  maxFiles: 5,
  title: 120,
  description: 2000,
  websiteUrl: 300,
  additionalRequirements: 1000,
  customTimeline: 120,
  fullName: 120,
  company: 160,
  email: 160,
  phone: 30,
  country: 80,
  message: 1000,
};

export const REQUEST_FILE_ACCEPT = '.pdf,.docx,.png,.jpg,.jpeg,.webp';

const FILE_EXTENSIONS = new Set(['pdf', 'docx', 'png', 'jpg', 'jpeg', 'webp']);

const FILE_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'image/png',
  'image/jpeg',
  'image/webp',
]);

export const BUDGET_OPTIONS = [
  { id: 'under-500', labelKey: 'serviceRequest.budget.under500' },
  { id: '500-1000', labelKey: 'serviceRequest.budget.range500' },
  { id: '1000-3000', labelKey: 'serviceRequest.budget.range1000' },
  { id: '3000-5000', labelKey: 'serviceRequest.budget.range3000' },
  { id: 'above-5000', labelKey: 'serviceRequest.budget.above5000' },
  { id: 'unsure', labelKey: 'serviceRequest.budget.unsure' },
];

export const TIMELINE_OPTIONS = [
  { id: 'asap', labelKey: 'serviceRequest.timeline.asap' },
  { id: 'one-month', labelKey: 'serviceRequest.timeline.oneMonth' },
  { id: 'three-months', labelKey: 'serviceRequest.timeline.threeMonths' },
  { id: 'flexible', labelKey: 'serviceRequest.timeline.flexible' },
  { id: 'custom', labelKey: 'serviceRequest.timeline.custom' },
];

export const CONTACT_METHODS = [
  { id: 'email', labelKey: 'serviceRequest.methods.email' },
  { id: 'phone', labelKey: 'serviceRequest.methods.phone' },
  { id: 'whatsapp', labelKey: 'serviceRequest.methods.whatsapp' },
];

export const REQUEST_STEPS = ['services', 'project', 'contact', 'review'];

export function emptyServiceRequest() {
  return {
    serviceIds: [],
    customProject: false,
    projectTitle: '',
    projectDescription: '',
    websiteUrl: '',
    budget: '',
    timeline: '',
    customTimeline: '',
    additionalRequirements: '',
    attachments: [],
    fullName: '',
    company: '',
    email: '',
    phone: '',
    country: '',
    contactMethod: '',
    message: '',
    privacyAccepted: false,
  };
}

function extensionOf(name) {
  const parts = String(name).toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

export function attachmentProblem(file) {
  const extension = extensionOf(file.name);
  const typeAllowed = FILE_TYPES.has(file.type) || FILE_EXTENSIONS.has(extension);
  if (!typeAllowed) return 'serviceRequest.errors.fileType';
  if (file.size > REQUEST_LIMITS.maxFileBytes) return 'serviceRequest.errors.fileSize';
  return '';
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isValidPhone(value) {
  const trimmed = value.trim();
  if (!/^\+?[0-9][0-9\s().-]{6,24}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 8 && digits.length <= 15;
}

export function isValidWebsite(value) {
  try {
    const url = new URL(value.trim());
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

function tooLong(value, limit) {
  return value.trim().length > limit;
}

export function validateRequestStep(step, values) {
  const errors = {};

  if (step === 0) {
    if (values.serviceIds.length === 0 && !values.customProject) {
      errors.services = 'serviceRequest.errors.servicesRequired';
    }
  }

  if (step === 1) {
    if (!values.projectTitle.trim()) errors.projectTitle = 'serviceRequest.errors.titleRequired';
    else if (tooLong(values.projectTitle, REQUEST_LIMITS.title)) {
      errors.projectTitle = 'serviceRequest.errors.tooLong';
    }
    if (!values.projectDescription.trim()) {
      errors.projectDescription = 'serviceRequest.errors.descriptionRequired';
    } else if (tooLong(values.projectDescription, REQUEST_LIMITS.description)) {
      errors.projectDescription = 'serviceRequest.errors.tooLong';
    }
    if (values.websiteUrl.trim() && !isValidWebsite(values.websiteUrl)) {
      errors.websiteUrl = 'serviceRequest.errors.website';
    }
    if (!values.budget) errors.budget = 'serviceRequest.errors.budgetRequired';
    if (!values.timeline) errors.timeline = 'serviceRequest.errors.timelineRequired';
    if (values.timeline === 'custom' && !values.customTimeline.trim()) {
      errors.customTimeline = 'serviceRequest.errors.customTimeline';
    }
    if (tooLong(values.additionalRequirements, REQUEST_LIMITS.additionalRequirements)) {
      errors.additionalRequirements = 'serviceRequest.errors.tooLong';
    }
    const badFile = values.attachments.find((item) => attachmentProblem(item.file));
    if (badFile) errors.attachments = attachmentProblem(badFile.file);
  }

  if (step === 2) {
    if (!values.fullName.trim()) errors.fullName = 'serviceRequest.errors.nameRequired';
    else if (tooLong(values.fullName, REQUEST_LIMITS.fullName)) errors.fullName = 'serviceRequest.errors.tooLong';

    const email = values.email.trim();
    const phone = values.phone.trim();
    if (email && !isValidEmail(email)) errors.email = 'serviceRequest.errors.email';
    if (phone && !isValidPhone(phone)) errors.phone = 'serviceRequest.errors.phone';
    if (!email && !phone) errors.contactChannel = 'serviceRequest.errors.contactChannel';
    if (!values.contactMethod) errors.contactMethod = 'serviceRequest.errors.methodRequired';
    if (values.contactMethod === 'email' && !email) errors.email = 'serviceRequest.errors.emailRequired';
    if ((values.contactMethod === 'phone' || values.contactMethod === 'whatsapp') && !phone) {
      errors.phone = 'serviceRequest.errors.phoneRequired';
    }
    if (tooLong(values.company, REQUEST_LIMITS.company)) errors.company = 'serviceRequest.errors.tooLong';
    if (tooLong(values.country, REQUEST_LIMITS.country)) errors.country = 'serviceRequest.errors.tooLong';
    if (tooLong(values.message, REQUEST_LIMITS.message)) errors.message = 'serviceRequest.errors.tooLong';
  }

  if (step === 3 && !values.privacyAccepted) {
    errors.privacyAccepted = 'serviceRequest.errors.privacyRequired';
  }

  return errors;
}
