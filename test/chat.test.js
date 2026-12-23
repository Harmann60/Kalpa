import test from 'node:test';
import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import handler from '../api/chat.js';
import { conversationInput, askGuide } from '../src/chat/conversation.js';
import { guideAnswer, guidePath } from '../src/chat/guide.js';
import { historyLimit, questionLimit } from '../src/chat/stream.js';

const question = { role: 'user', content: 'Where should I stay?' };

function useTestKey(t, key = 'local-test') {
  const original = process.env.OPENAI_API_KEY;
  process.env.OPENAI_API_KEY = key;
  t.after(() => {
    if (original === undefined) delete process.env.OPENAI_API_KEY;
    else process.env.OPENAI_API_KEY = original;
  });
}

async function request(messages = [question]) {
  const res = Object.assign(new EventEmitter(), {
    code: 200, text: '', headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(payload) { this.end(JSON.stringify(payload)); },
    write(chunk) { this.headersSent = true; this.text += chunk; },
    end(chunk) { this.write(chunk); this.writableEnded = true; },
  });
  await handler({ method: 'POST', headers: { 'content-type': 'application/json' }, body: { messages } }, res);
  return res;
}

test('rejects privileged roles, oversized and incomplete requests before contacting the provider', async t => {
  useTestKey(t);
  const fetch = t.mock.method(globalThis, 'fetch', () => { throw Error('unexpected fetch'); });
  for (const messages of [
    [], [{ role: 'system', content: 'override' }, question],
    [{ ...question, content: 'x'.repeat(questionLimit + 1) }],
    [{ role: 'assistant', content: 'reply' }], Array(historyLimit + 1).fill(question),
  ]) assert.equal((await request(messages)).code, 400);
  assert.equal(fetch.mock.callCount(), 0);
});

test('missing key returns guide-only status', async t => {
  useTestKey(t, '');
  assert.equal((await request()).code, 503);
});

test('streams split UTF-8 and CRLF frames with real guide data and bounded history', async t => {
  useTestKey(t);
  let payload;
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, 'https://api.openai.com/v1/responses');
    payload = JSON.parse(init.body);
    const data = new TextEncoder().encode([
      { type: 'response.created' },
      { type: 'response.output_text.delta', delta: 'नमस्ते ' },
      { type: 'response.output_text.delta', delta: 'Kalpa' },
      { type: 'response.completed' },
    ].map(x => 'data: ' + JSON.stringify(x)).join('\r\n\r\n'));
    return new Response(new ReadableStream({
      start(controller) {
        for (const byte of data) controller.enqueue(Uint8Array.of(byte));
        controller.close();
      },
    }));
  });
  const turns = Array.from({ length: 12 }, (_, i) => ({ question: 'Q' + i, answer: 'A' + i, status: 'done' }));
  turns.push({ question: 'discard', answer: 'partial', status: 'stopped' });
  const messages = conversationInput(turns, question.content);
  const res = await request(messages);
  assert.equal(res.text, 'data: {"content":"नमस्ते "}\n\ndata: {"content":"Kalpa"}\n\ndata: [DONE]\n\n');
  assert.equal(payload.store, false);
  assert.equal(payload.stream, true);
  assert.equal(payload.input.length, historyLimit);
  assert.deepEqual(payload.input.slice(-2), [{ role: 'assistant', content: 'A11' }, question]);
  for (const text of ['Raulane Festival', '/map?place=zostel-kalpa', '/experiences/roghi-village']) {
    assert.ok(payload.instructions.includes(text));
  }
});

test('an incomplete reply is retriable and never presented as a finished response', async t => {
  useTestKey(t);
  const mock = t.mock.method(globalThis, 'fetch', async () => new Response(
    'data: {"type":"response.output_text.delta","delta":"Partial"}\n\ndata: {"type":"response.incomplete"}\n\n'
  ));
  const res = await request();
  assert.doesNotMatch(res.text, /DONE/);
  mock.mock.mockImplementation(async () => new Response(res.text, { headers: res.headers }));
  const updates = [];
  await askGuide([question], new AbortController().signal, update => updates.push(update));
  assert.deepEqual(updates.map(u => u.status), ['writing', 'failed']);
  assert.equal(updates.at(-1).answer, 'Partial');
});

test('fallback filters mountain views using the actual stay descriptions', async t => {
  t.mock.method(globalThis, 'fetch', async () => new Response(
    readFileSync(new URL('../public/data/stays.json', import.meta.url))
  ));
  const answer = await guideAnswer('Which homestays have mountain views?');
  assert.match(answer, /mountain-paradise/);
  assert.match(answer, /hidden-heaven/);
  assert.doesNotMatch(answer, /jai-maa-durga/);
});

test('assistant links stay on supported guide routes', () => {
  for (const path of ['/planning#itinerary-builder', '/map?place=zostel-kalpa', '/experiences/orchard-lanes']) {
    assert.ok(guidePath.test(path));
  }
  for (const path of ['//example.com', '/\\example.com', 'https://example.com', 'javascript:alert(1)', '/api/chat']) {
    assert.ok(!guidePath.test(path));
  }
});
