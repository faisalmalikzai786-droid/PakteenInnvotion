/**
 * Future service-request adapter.
 * POST /api/v1/service-requests
 *
 * The PHP API must validate input, store files outside the public web root,
 * use prepared statements, and avoid logging personal details.
 * This module does not upload files or save inquiries in the browser.
 */

export const SERVICE_REQUEST_ENDPOINT = '/api/v1/service-requests';

/** Stay false until the PHP endpoint exists. The page must not pretend a request was stored. */
export const serviceRequestBackendReady = false;

export function buildServiceRequestPayload(values, locale) {
  return {
    serviceIds: [...values.serviceIds],
    customProject: values.customProject === true,
    projectTitle: values.projectTitle.trim(),
    projectDescription: values.projectDescription.trim(),
    websiteUrl: values.websiteUrl.trim(),
    budget: values.budget,
    timeline: values.timeline,
    customTimeline: values.customTimeline.trim(),
    additionalRequirements: values.additionalRequirements.trim(),
    fullName: values.fullName.trim(),
    company: values.company.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    country: values.country.trim(),
    contactMethod: values.contactMethod,
    message: values.message.trim(),
    attachments: values.attachments.map((item) => ({
      name: item.name,
      size: item.size,
      type: item.type || '',
    })),
    locale,
    privacyAcknowledged: values.privacyAccepted === true,
  };
}

export async function submitServiceRequest(payload) {
  if (!serviceRequestBackendReady) {
    const error = new Error('Service request backend is not connected');
    error.code = 'backend-not-ready';
    throw error;
  }

  const response = await fetch(SERVICE_REQUEST_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    credentials: 'same-origin',
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = new Error('Service request failed');
    error.status = response.status;
    throw error;
  }

  return response.json();
}
