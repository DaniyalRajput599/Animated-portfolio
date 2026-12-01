import { sendContactMessage } from '../server/contact-service.js';

const requestLimit = 5;
const requestWindowMs = 15 * 60 * 1000;

export function createContactApi({ env = process.env, resendFetch = fetch, now = Date.now } = {}) {
  const requestTimesByIp = new Map();

  function isRateLimited(request) {
    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp = request.headers.get('x-real-ip') || forwardedFor?.split(',')[0].trim() || 'unknown';
    const currentTime = now();
    const recentRequestTimes = (requestTimesByIp.get(clientIp) || [])
      .filter((timestamp) => currentTime - timestamp < requestWindowMs);

    if (recentRequestTimes.length >= requestLimit) {
      requestTimesByIp.set(clientIp, recentRequestTimes);
      return true;
    }

    recentRequestTimes.push(currentTime);
    requestTimesByIp.set(clientIp, recentRequestTimes);

    if (requestTimesByIp.size > 1000) {
      for (const [ip, timestamps] of requestTimesByIp) {
        if (!timestamps.some((timestamp) => currentTime - timestamp < requestWindowMs)) {
          requestTimesByIp.delete(ip);
        }
      }
    }

    return false;
  }

  return {
    async fetch(request) {
      const jsonResponse = (body, status) => Response.json(body, { status });

      if (request.method !== 'POST') {
        return jsonResponse({ error: 'Method not allowed.' }, 405);
      }

      if (isRateLimited(request)) {
        return jsonResponse({ error: 'Too many messages. Please try again later.' }, 429);
      }

      const contentType = request.headers.get('content-type')?.split(';', 1)[0].trim().toLowerCase();
      if (contentType !== 'application/json') {
        return jsonResponse({ error: 'Send the contact form as JSON.' }, 415);
      }

      const bodyText = await request.text();
      if (Buffer.byteLength(bodyText) > 10 * 1024) {
        return jsonResponse({ error: 'Request is too large.' }, 413);
      }

      let body;
      try {
        body = JSON.parse(bodyText);
      } catch {
        return jsonResponse({ error: 'Please submit valid JSON.' }, 400);
      }

      const result = await sendContactMessage(body, { env, resendFetch });
      return jsonResponse(result.body, result.status);
    }
  };
}

export default createContactApi();
