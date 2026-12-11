/**
 * Future contact inquiry adapter.
 * POST /api/v1/contact/inquiries
 *
 * The PHP API must validate and sanitize input, use prepared statements,
 * rate-limit requests, reject cross-site posts, and avoid logging message bodies.
 * This module does not store inquiries in the browser.
 */

export const CONTACT_INQUIRY_ENDPOINT = '/api/v1/contact/inquiries';

export async function submitContactInquiry(payload) {
  const response = await fetch(CONTACT_INQUIRY_ENDPOINT, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    credentials: 'same-origin',
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const error = new Error('Contact inquiry request failed');
    error.status = response.status;
    throw error;
  }

  return response.json();
}
