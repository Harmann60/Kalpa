import { historyLimit, readEvents } from './stream.js';
import { guideAnswer } from './guide.js';

export function conversationInput(turns, question) {
  const messages = turns.filter(t => ['done', 'local'].includes(t.status))
    .slice(-Math.floor(historyLimit / 2))
    .flatMap(t => [
      { role: 'user', content: t.question },
      { role: 'assistant', content: t.answer.slice(0, 6000) },
    ]);
  return [...messages, { role: 'user', content: question }];
}

export async function askGuide(messages, signal, update) {
  let answer = '';
  let limited = false;
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    });
    limited = response.status === 429;
    if (!response.ok || !response.headers.get('content-type')?.includes('text/event-stream')) {
      throw new Error('AI unavailable');
    }
    for await (const data of readEvents(response.body)) {
      if (data === '[DONE]' && answer.trim()) return update({ status: 'done', answer });
      const { content } = JSON.parse(data);
      if (typeof content !== 'string') break;
      answer += content;
      update({ status: 'writing', answer });
    }
  } catch {
    // Handle network failures and interrupted streams the same way as an early EOF.
  }
  if (signal.aborted) return;
  if (answer) return update({ status: 'failed', answer });
  const local = await guideAnswer(messages.at(-1).content);
  if (!signal.aborted) update({ status: 'local', answer: local, limited });
}
