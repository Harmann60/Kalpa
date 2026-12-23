import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import { trackEvent } from '../utils/analytics';
import { askGuide, conversationInput } from '../chat/conversation';
import { guidePath } from '../chat/guide';
import { questionLimit } from '../chat/stream';
import './chat.css';

const suggestions = [
  'Plan two days in Kalpa',
  'Which homestays have mountain views?',
  'When is the Raulane festival?',
];

const icons = {
  chat: 'M21 14a3 3 0 0 1-3 3H9l-6 4V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3z M8 8h8 M8 12h5',
  expand: 'M14 4h6v6 M20 4l-7 7 M10 20H4v-6 M4 20l7-7',
  shrink: 'M20 10h-6V4 M14 10l7-7 M4 14h6v6 M10 14l-7 7',
  close: 'M5 5l14 14M19 5L5 19',
  new: 'M12 4v16M4 12h16',
  copy: 'M8 8h12v13H8z M15 5V3H3v13h2',
  check: 'M4 12l5 5L20 6',
  retry: 'M4 10a8 8 0 1 1 1 7 M4 4v6h6',
};

function Icon({ name, size = 19 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  );
}

function renderInlineFormatting(text, onNavigate) {
  const parts = [];
  const tokenRegex = /(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={match.index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={match.index}>{token.slice(1, -1)}</em>);
    } else {
      const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        if (guidePath.test(href)) {
          parts.push(
            <Link key={match.index} to={href} className="chat-inline-link" onClick={onNavigate}>
              {label}
            </Link>
          );
        } else {
          parts.push(label);
        }
      }
    }

    lastIndex = match.index + token.length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function FormattedMessage({ text, onNavigate }) {
  const lines = text.split('\n');
  const blocks = [];
  let listItems = [];

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      blocks.push(
        <ul key={`${keyPrefix}-ul`} className="chat-msg-list">
          {listItems.map((item, idx) => (
            <li key={idx}>{renderInlineFormatting(item, onNavigate)}</li>
          ))}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    const bulletMatch = /^\s*[-*]\s+(.*)$/.exec(line);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
    } else {
      flushList(`line-${index}`);
      if (line.trim() === '') {
        if (blocks.length > 0) {
          blocks.push(<div key={`sp-${index}`} className="chat-msg-spacer" />);
        }
      } else {
        blocks.push(
          <p key={`p-${index}`} className="chat-msg-p">
            {renderInlineFormatting(line, onNavigate)}
          </p>
        );
      }
    }
  });

  flushList('end');
  return <>{blocks}</>;
}

function CopyReply({ text }) {
  const [notice, setNotice] = useState('');
  useEffect(() => {
    if (!notice) return;
    const timeout = setTimeout(() => setNotice(''), 2000);
    return () => clearTimeout(timeout);
  }, [notice]);
  return (
    <button type="button" onClick={async () => {
      try {
        await navigator.clipboard.writeText(text);
        setNotice('Copied');
      } catch {
        setNotice('Select text to copy');
      }
    }}>
      <Icon name={notice === 'Copied' ? 'check' : 'copy'} size={16} />
      {notice || 'Copy'}
    </button>
  );
}

function Reply({ turn, onNavigate, onRetry }) {
  const { question, answer, status, limited } = turn;
  return (
    <article className="chat-turn">
      <p className="chat-question">{question}</p>
      <div className="chat-answer" aria-busy={status === 'writing'}>
        {status === 'waiting' && <span className="chat-wait" role="status">Thinking…</span>}
        {status === 'local' && (
          <p className="chat-source">
            {limited ? 'AI limit reached. Try again in a minute.' : 'AI unavailable.'} Showing the site guide.
          </p>
        )}
        {answer && <FormattedMessage text={answer} onNavigate={onNavigate} />}
        {status === 'stopped' && <p className="chat-note">Reply stopped.</p>}
        {status === 'failed' && <p className="chat-note">The connection ended mid-reply.</p>}
        {status === 'writing' || status === 'waiting' ? null : (
          <div className="chat-tools">
            {status === 'done' && <span>GPT</span>}
            {answer && <CopyReply text={answer} />}
            {onRetry && (
              <button type="button" onClick={onRetry}>
                <Icon name="retry" size={16} />{status === 'done' ? 'Regenerate' : 'Try again'}
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ChatWidget({ isOpen, setIsOpen }) {
  const [turns, setTurns] = useState([]);
  const [input, setInput] = useState('');
  const [expanded, setExpanded] = useState(false);
  const panel = useRef(null);
  const inputRef = useRef(null);
  const scroller = useRef(null);
  const follow = useRef(true);
  const active = useRef(null);
  const busy = ['waiting', 'writing'].includes(turns.at(-1)?.status);

  useEffect(() => {
    const dialog = panel.current;
    if (isOpen) {
      dialog.showModal();
      inputRef.current.focus({ preventScroll: true });
    }
    return () => dialog.close();
  }, [isOpen]);

  useEffect(() => () => active.current?.abort(), []);

  useEffect(() => {
    const el = scroller.current;
    if (isOpen && follow.current) el.scrollTop = el.scrollHeight;
  }, [isOpen, turns, expanded]);

  function stop() {
    if (!active.current) return;
    active.current.abort();
    active.current = null;
    setTurns(prev => [...prev.slice(0, -1), { ...prev.at(-1), status: 'stopped' }]);
    inputRef.current.focus();
  }

  function reset() {
    stop();
    setTurns([]);
    setInput('');
    inputRef.current.focus();
  }

  async function send(text, retry = false) {
    const question = text.trim();
    if (!question || active.current) return;
    const previous = retry ? turns.slice(0, -1) : turns;
    const messages = conversationInput(previous, question);
    const controller = new AbortController();
    active.current = controller;
    follow.current = true;
    if (!retry) setInput('');
    inputRef.current.focus();
    const update = reply => {
      if (active.current === controller) setTurns([...previous, { question, ...reply }]);
    };
    update({ status: 'waiting', answer: '' });
    trackEvent('chat_message_sent', { messageCount: messages.length });
    try {
      await askGuide(messages, controller.signal, update);
    } finally {
      if (active.current === controller) active.current = null;
    }
  }

  const close = () => setIsOpen(false);

  return (
    <>
      <button type="button" className="chat-widget-bubble" onClick={() => setIsOpen(true)}
        title="Ask KalpaGuide" aria-label="Open KalpaGuide chat" aria-haspopup="dialog" aria-expanded={isOpen}>
        <Icon name="chat" size={25} />
      </button>
      <dialog ref={panel} data-lenis-prevent="" aria-labelledby="chat-title"
        className={'chat-widget-panel' + (expanded ? ' expanded' : '')}
        onCancel={close} onClick={e => {
          if (e.target !== panel.current) return;
          const rect = e.target.getBoundingClientRect();
          if (e.clientX < rect.left || e.clientX > rect.right ||
              e.clientY < rect.top || e.clientY > rect.bottom) close();
        }}>
        <header className="chat-heading">
          <span id="chat-title">KalpaGuide</span>
          {turns.length > 0 &&
            <button type="button" aria-label="New chat" title="New chat" onClick={reset}><Icon name="new" /></button>}
          <button type="button" className="chat-resize" onClick={() => setExpanded(!expanded)}
            aria-label={expanded ? 'Collapse chat' : 'Expand chat'} title={expanded ? 'Collapse chat' : 'Expand chat'}>
            <Icon name={expanded ? 'shrink' : 'expand'} />
          </button>
          <button type="button" aria-label="Close chat" title="Close chat" onClick={close}><Icon name="close" /></button>
        </header>

        <div ref={scroller} className="chat-scroll" onScroll={e => {
          const el = e.currentTarget;
          follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 60;
        }}>
          {turns.length === 0 ? (
            <div className="chat-welcome">
              <h2>What would you<br />like to <em>explore?</em></h2>
              {suggestions.map(prompt => (
                <button key={prompt} type="button" onClick={() => send(prompt)}>
                  {prompt} <Arrow angle={-45} size={17} />
                </button>
              ))}
            </div>
          ) : (
            <div role="log" aria-label="Conversation" aria-busy={busy}>
              {turns.map((turn, i) => (
                <Reply key={i} turn={turn} onNavigate={close}
                  onRetry={!busy && i === turns.length - 1 ? () => send(turn.question, true) : null} />
              ))}
            </div>
          )}
        </div>

        <form className="chat-compose" onSubmit={event => { event.preventDefault(); send(input); }}>
          <div className="chat-field">
            <textarea rows={1} ref={inputRef} aria-label="Message KalpaGuide" maxLength={questionLimit}
              placeholder={turns.at(-1)?.status === 'done' ? 'Ask a follow-up…' : 'Ask about Kalpa…'}
              value={input} onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send(input);
                }
              }} />
            {busy ? (
              <button key="stop" type="button" aria-label="Stop generating" title="Stop generating" onClick={stop}>
                <span className="chat-stop" />
              </button>
            ) : (
              <button key="send" type="submit" disabled={!input.trim()} aria-label="Send message" title="Send message">
                <Arrow angle={-90} />
              </button>
            )}
          </div>
          <p>AI replies use OpenAI. Keep personal details private.</p>
        </form>
      </dialog>
    </>
  );
}
