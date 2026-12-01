import assert from 'node:assert/strict';
import { afterEach, beforeEach, test } from 'node:test';
import { createApp } from '../server/app.js';

const validSubmission = {
  name: 'Taylor Example',
  email: 'taylor@example.com',
  message: 'I would like to discuss a project with you.'
};

let server;
let baseUrl;
let sentEmail;

beforeEach(async () => {
  sentEmail = null;
  const app = createApp({
    env: {
      RESEND_API_KEY: 'test-key',
      CONTACT_FROM: 'Portfolio <hello@example.com>',
      CONTACT_TO: 'owner@example.com'
    },
    resendFetch: async (_url, options) => {
      sentEmail = { headers: options.headers, body: JSON.parse(options.body) };
      return { ok: true, status: 200 };
    }
  });

  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

afterEach(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => error ? reject(error) : resolve());
  });
});

test('health endpoint reports the server is ready', async () => {
  const response = await fetch(`${baseUrl}/api/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});

test('built portfolio assets are served from the configured deployment base path', async () => {
  const response = await fetch(`${baseUrl}/Animated-portfolio/images/avatar.svg`);

  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /image\/svg\+xml/);
});

test('valid contact form sends a message through Resend', async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(validSubmission)
  });

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { message: 'Your message has been sent. Thank you!' });
  assert.equal(sentEmail.headers.Authorization, 'Bearer test-key');
  assert.equal(sentEmail.body.from, 'Daniyal Portfolio <hello@example.com>');
  assert.equal(sentEmail.body.to[0], 'owner@example.com');
  assert.equal(sentEmail.body.reply_to, validSubmission.email);
  assert.match(sentEmail.body.text, /I would like to discuss a project/);
  assert.match(sentEmail.body.html, /cid:daniyal-portfolio-avatar/);
  assert.match(sentEmail.body.html, /Taylor Example/);
  assert.equal(sentEmail.body.attachments[0].content_id, 'daniyal-portfolio-avatar');
  assert.equal(sentEmail.body.attachments[0].content_type, 'image/svg+xml');
});

test('invalid submissions are rejected without contacting Resend', async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...validSubmission, email: 'not-an-email' })
  });

  assert.equal(response.status, 400);
  assert.equal(sentEmail, null);
});

test('contact details are escaped in the HTML email', async () => {
  const response = await fetch(`${baseUrl}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: '<b>Taylor</b>',
      email: 'taylor@example.com',
      message: '<script>alert(1)</script>'
    })
  });

  assert.equal(response.status, 201);
  assert.match(sentEmail.body.html, /&lt;b&gt;Taylor&lt;\/b&gt;/);
  assert.match(sentEmail.body.html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
});

test('unconfigured email credentials return a clear service error', async () => {
  const app = createApp({ env: {}, resendFetch: async () => assert.fail('Resend should not be called') });
  const unconfiguredServer = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => unconfiguredServer.once('listening', resolve));

  try {
    const response = await fetch(`http://127.0.0.1:${unconfiguredServer.address().port}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validSubmission)
    });
    assert.equal(response.status, 503);
    assert.match((await response.json()).error, /not configured/);
  } finally {
    await new Promise((resolve, reject) => {
      unconfiguredServer.close((error) => error ? reject(error) : resolve());
    });
  }
});
