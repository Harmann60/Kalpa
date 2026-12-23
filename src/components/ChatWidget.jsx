import { useState, useRef, useEffect, Fragment } from 'react';
import { Link } from 'react-router-dom';
import { trackEvent } from '../utils/analytics';

const WELCOME_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  content:
    "Hi! I'm **KalpaGuide** — your assistant for exploring Kalpa and Kinnaur. Ask me anything about treks, stays, festivals, weather, or trip planning.",
};

const SUGGESTIONS = [
  'What are the best treks near Kalpa?',
  'Tell me about the Raulane festival',
  'Recommend budget stays',
  'How do I get to Kalpa?',
];

const LOCAL_GUIDE_TOPICS = [
  {
    keywords: ['trek', 'hike', 'chakka', 'meadow', 'roghi', 'temple', 'see', 'do', 'experience'],
    reply:
      'Top experiences in Kalpa:\n- **Chakka Meadows Hike** — 3 km (one way) forest & stream climb to 3,800 m facing Kinner Kailash.\n- **Roghi Cliff Viewpoint** — 4 km drive to dramatic Sutlej gorge sunset views.\n- **Roghi Village Walk** & **Narayan-Nagini Temple** — heritage wooden architecture and orchards.\nExplore full guides on [Experiences](/experiences).',
  },
  {
    keywords: ['festival', 'event', 'raulane', 'sazo', 'phagul', 'tribal', 'culture'],
    reply:
      'Key cultural events in Kalpa:\n- **Sazo & Phagul** (Jan–Feb): Sacred winter-to-spring village rituals.\n- **Raulane Festival**: 5–7 day ceremony where men in red *gacchi* masks dance as Sauni spirits.\n- **National Tribal Festival** (Oct 30–31): Folk dances, wood carvings, and weaving in Reckong Peo.\nSee the calendar on [Events](/events).',
  },
  {
    keywords: ['stay', 'hotel', 'homestay', 'hostel', 'zostel', 'budget', 'price', 'room', 'book'],
    reply:
      'For shared dorms, look at Zostel Kalpa or The Alpine Nest in Reckong Peo. For a homestay near Reckong Peo, try Palmo, Himnest or Whistling Pines. See [all stays](/stays) for property photos and booking links. Choose your dates there for current rates.',
  },
  {
    keywords: ['reach', 'route', 'bus', 'train', 'flight', 'hrtc', 'shimla', 'permit', 'ilp', 'weather', 'pack', 'get to'],
    reply:
      'Getting to Kalpa:\n- **Primary route**: Shimla–Kinnaur via NH5 (gradual acclimatization; overnight HRTC buses run to Reckong Peo, 10 km from Kalpa).\n- **Permits**: Indian citizens need no permit; foreign nationals need an Inner Line Permit only beyond Reckong Peo toward Spiti.\nCheck seasonal advice & routes on [Planning](/planning).',
  },
  {
    keywords: ['contact', 'phone', 'email', 'office', 'help', 'desk'],
    reply:
      'You can reach the Kalpa Tourism Information Desk daily (9 AM – 6 PM) at **+91 78000 12345** or **travel@kalpa-tourism.in**, or send a trip inquiry on [Contact](/contact).',
  },
];

function getLocalFallbackReply(query) {
  const lower = query.toLowerCase();
  const match = LOCAL_GUIDE_TOPICS.find((topic) =>
    topic.keywords.some((kw) => lower.includes(kw))
  );
  if (match) return match.reply;

  return (
    "I'm currently running in offline guide mode, but I can still help! Try asking about **treks**, **stays**, **festivals**, **routes & permits**, or visit [Experiences](/experiences), [Stays](/stays), and [Planning](/planning)."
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
        if (href.startsWith('/')) {
          parts.push(
            <Link key={match.index} to={href} className="chat-inline-link" onClick={onNavigate}>
              {label}
            </Link>
          );
        } else if (/^https?:\/\//i.test(href)) {
          parts.push(
            <a
              key={match.index}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="chat-inline-link"
            >
              {label}
            </a>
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

export default function ChatWidget({ isOpen, setIsOpen }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const panelRef = useRef(null);
  const bubbleRef = useRef(null);

  useEffect(() => {
    if (isOpen) messagesEndRef.current?.scrollIntoView({ behavior: 'instant', block: 'nearest' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 200);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;

    function handleClickOutside(e) {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        if (bubbleRef.current && bubbleRef.current.contains(e.target)) return;
        setIsOpen(false);
      }
    }

    function handleEscape(e) {
      if (e.key === 'Escape') {
        setIsOpen(false);
        const trigger = bubbleRef.current?.offsetWidth ? bubbleRef.current : document.querySelector('.menu-toggle');
        trigger?.focus();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, setIsOpen]);

  async function sendMessage(text) {
    const userMessage = { role: 'user', content: text };
    const newMessages = [...messages, userMessage];
    const apiMessages = newMessages
      .filter((msg) => msg.id !== 'welcome')
      .map(({ role, content }) => ({ role, content }));

    setMessages(newMessages);
    setInput('');
    setIsLoading(true);
    trackEvent('chat_message_sent', { messageCount: apiMessages.length });

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      });

      if (!res.ok || !res.body) {
        const fallbackText = getLocalFallbackReply(text);
        setMessages([...newMessages, { role: 'assistant', content: fallbackText }]);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let assistantContent = '';
      let buffer = '';

      setMessages([...newMessages, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed.startsWith('data: ')) continue;
          const data = trimmed.slice(6);
          if (data === '[DONE]') break;
          try {
            const parsed = JSON.parse(data);
            if (parsed.content) {
              assistantContent += parsed.content;
              setMessages([...newMessages, { role: 'assistant', content: assistantContent }]);
            }
          } catch {
            // Skip incomplete or malformed SSE JSON frame
          }
        }
      }

      if (!assistantContent) {
        setMessages([...newMessages, { role: 'assistant', content: getLocalFallbackReply(text) }]);
      }
    } catch {
      setMessages([
        ...newMessages,
        { role: 'assistant', content: getLocalFallbackReply(text) },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    sendMessage(trimmed);
  }

  function handleSuggestionClick(text) {
    if (isLoading) return;
    sendMessage(text);
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  }

  function handleReset() {
    if (isLoading) return;
    setMessages([WELCOME_MESSAGE]);
  }

  return (
    <>
      <button
        ref={bubbleRef}
        type="button"
        className={`chat-widget-bubble ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close KalpaGuide chat' : 'Open KalpaGuide chat'}
        aria-expanded={isOpen}
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        )}
      </button>

      <div
        ref={panelRef}
        className={`chat-widget-panel ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="false"
        aria-label="KalpaGuide Tourism Assistant"
        aria-hidden={!isOpen} inert={!isOpen} data-lenis-prevent=""
      >
        <div className="chat-panel-header">
          <div className="chat-panel-header-info">
            <div className="chat-avatar">K</div>
            <div>
              <h4 className="chat-panel-title">KalpaGuide</h4>
              <span className="chat-panel-status">Kalpa Travel Assistant</span>
            </div>
          </div>
          <div className="chat-panel-actions">
            {messages.length > 1 ? (
              <button
                type="button"
                className="chat-panel-reset"
                onClick={handleReset}
                disabled={isLoading}
                aria-label="Clear conversation"
              >
                Clear
              </button>
            ) : null}
            <button
              type="button"
              className="chat-panel-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        <div className="chat-panel-messages">
          {messages.map((msg, i) => (
            <Fragment key={msg.id || i}>
              <div className={`chat-msg ${msg.role}`}>
                {msg.role === 'assistant' && <div className="chat-msg-avatar">K</div>}
                <div className="chat-msg-bubble">
                  <FormattedMessage text={msg.content} onNavigate={() => setIsOpen(false)} />
                </div>
              </div>
            </Fragment>
          ))}
          {isLoading && messages[messages.length - 1]?.role === 'user' && (
            <div className="chat-msg assistant">
              <div className="chat-msg-avatar">K</div>
              <div className="chat-msg-bubble typing">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {messages.length <= 1 && (
          <div className="chat-suggestions">
            {SUGGESTIONS.map((s, i) => (
              <button key={i} type="button" className="chat-suggestion-btn" onClick={() => handleSuggestionClick(s)}>
                {s}
              </button>
            ))}
          </div>
        )}

        <form className="chat-panel-input" onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Kalpa..."
            disabled={isLoading}
            className="chat-input-field"
          />
          <button type="submit" className="chat-send-btn" disabled={!input.trim() || isLoading} aria-label="Send message">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
