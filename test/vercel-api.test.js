import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createContactApi } from '../api/contact.js';
import healthApi from '../api/health.js';

const validSubmission = {
  name: 'Taylor Example',
  email: 'taylor@example.com',
  message: 'I would like to discuss a project with you.'
};

test('Vercel contact function sends valid submissions through Resend', async () => {
  let sentEmail;
  const api = createContactApi({
    env: {
      RESEND_API_KEY: 'test-key',
      CONTACT_FROM: 'Portfolio <hello@example.com>',
      CONTACT_TO: 'owner@example.com'
    },
    resendFetch: async (_url, options) => {
      sentEmail = JSON.parse(options.body);
      return { ok: true, status: 200 };
    }
  });

  const response = await api.fetch(new Request('https://portfolio.example/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Real-IP': '203.0.113.10'
    },
    body: JSON.stringify(validSubmission)
  }));

  assert.equal(response.status, 201);
  assert.deepEqual(await response.json(), { message: 'Your message has been sent. Thank you!' });
  assert.equal(sentEmail.to[0], 'owner@example.com');
  assert.match(sentEmail.html, /cid:daniyal-portfolio-avatar/);
});

test('Vercel contact function returns JSON errors for malformed requests', async () => {
  const api = createContactApi({ env: {}, resendFetch: async () => assert.fail('Resend should not be called') });
  const response = await api.fetch(new Request('https://portfolio.example/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalid'
  }));

  assert.equal(response.status, 400);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.deepEqual(await response.json(), { error: 'Please submit valid JSON.' });
});

test('Vercel contact function rate limits repeated requests from the same IP', async () => {
  let sendCount = 0;
  const api = createContactApi({
    env: {
      RESEND_API_KEY: 'test-key',
      CONTACT_FROM: 'Portfolio <hello@example.com>',
      CONTACT_TO: 'owner@example.com'
    },
    resendFetch: async () => {
      sendCount += 1;
      return { ok: true, status: 200 };
    }
  });
  const makeRequest = () => api.fetch(new Request('https://portfolio.example/api/contact', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Real-IP': '203.0.113.11'
    },
    body: JSON.stringify(validSubmission)
  }));

  for (let attempt = 0; attempt < 5; attempt += 1) {
    assert.equal((await makeRequest()).status, 201);
  }

  const limitedResponse = await makeRequest();
  assert.equal(limitedResponse.status, 429);
  assert.equal(sendCount, 5);
});

test('Vercel health function returns a JSON ready status', async () => {
  const response = await healthApi.fetch(new Request('https://portfolio.example/api/health'));

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: 'ok' });
});
