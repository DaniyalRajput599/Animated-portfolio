import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const avatarFile = path.join(projectRoot, 'public', 'images', 'avatar.svg');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const fallbackMessage = 'Message could not be sent. Please email me directly instead.';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function formatSender(from) {
  const address = from.match(/<([^<>]+)>/)?.[1] || from;
  return `Daniyal Portfolio <${address.trim()}>`;
}

function validateSubmission(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Please submit a valid contact form.' };
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const website = typeof body.website === 'string' ? body.website.trim() : '';

  if (website) {
    return { error: 'Invalid form submission.' };
  }

  if (name.length < 2 || name.length > 100) {
    return { error: 'Name must be between 2 and 100 characters.' };
  }

  if (email.length > 254 || !emailPattern.test(email)) {
    return { error: 'Please enter a valid email address.' };
  }

  if (message.length < 10 || message.length > 5000) {
    return { error: 'Message must be between 10 and 5000 characters.' };
  }

  return { name, email, message };
}

export async function sendContactMessage(body, { env = process.env, resendFetch = fetch } = {}) {
  const submission = validateSubmission(body);
  if (submission.error) {
    return { status: 400, body: { error: submission.error } };
  }

  const { RESEND_API_KEY, CONTACT_FROM, CONTACT_TO } = env;
  if (!RESEND_API_KEY || !CONTACT_FROM || !CONTACT_TO) {
    return {
      status: 503,
      body: { error: 'The contact form is not configured yet. Please email me directly.' }
    };
  }

  try {
    const resendResponse = await resendFetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: formatSender(CONTACT_FROM),
        to: [CONTACT_TO],
        reply_to: submission.email,
        subject: `Portfolio message from ${submission.name}`,
        text: `Name: ${submission.name}\nEmail: ${submission.email}\n\n${submission.message}`,
        html: `
          <div style="font-family:Arial,sans-serif;color:#172033;line-height:1.6">
            <img src="cid:daniyal-portfolio-avatar" alt="Daniyal Portfolio" width="88" height="88" style="border-radius:50%;object-fit:cover">
            <h2>New portfolio message</h2>
            <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(submission.email)}</p>
            <p><strong>Message:</strong></p>
            <p style="white-space:pre-wrap">${escapeHtml(submission.message)}</p>
          </div>
        `,
        attachments: [
          {
            filename: 'daniyal-portfolio-avatar.svg',
            content: readFileSync(avatarFile).toString('base64'),
            content_id: 'daniyal-portfolio-avatar',
            content_type: 'image/svg+xml'
          }
        ]
      })
    });

    if (!resendResponse.ok) {
      console.error(`Resend rejected a contact message (HTTP ${resendResponse.status}).`);
      return { status: 502, body: { error: fallbackMessage } };
    }

    return { status: 201, body: { message: 'Your message has been sent. Thank you!' } };
  } catch (error) {
    console.error('Unable to reach the email service:', error);
    return { status: 502, body: { error: fallbackMessage } };
  }
}
