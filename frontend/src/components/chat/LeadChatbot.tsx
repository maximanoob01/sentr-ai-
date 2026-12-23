import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import robotGif from '../../assets/Ai Robot Vector Art.gif';
import { apiUrl } from '../../utils/api';
import {
  INITIAL_SUGGESTIONS,
  getRouteTeaser,
  getSectionTeaser,
  matchKnowledge,
  type SuggestedAction,
} from './chatbotKnowledge';
import './LeadChatbot.css';

type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
type ChatMode = 'qa' | 'lead_name' | 'lead_email' | 'lead_phone' | 'submitting' | 'done' | 'error';

interface ChatMessage {
  id: number;
  sender: 'bot' | 'user';
  text: string;
  tone?: 'error' | 'success';
  link?: { to: string; label: string };
}

interface LeadDraft {
  inquiryType: string;
  topicLabel: string;
  fullName: string;
  email: string;
  phone: string;
  company: string;
}

const INITIAL_DRAFT: LeadDraft = {
  inquiryType: 'general',
  topicLabel: 'General Inquiry',
  fullName: '',
  email: '',
  phone: '',
  company: '',
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 1,
    sender: 'bot',
    text: "Hi! I'm Ray from Sentr AI. Ask me anything about our solutions—or pick a question below.",
  },
];

function nearestCorner(clientX: number, clientY: number): Corner {
  const isRight = clientX >= window.innerWidth / 2;
  const isBottom = clientY >= window.innerHeight / 2;
  if (isBottom && isRight) return 'bottom-right';
  if (isBottom && !isRight) return 'bottom-left';
  if (!isBottom && isRight) return 'top-right';
  return 'top-left';
}

function parsePhoneAndCompany(raw: string): { phone: string; company: string } {
  const trimmed = raw.trim();
  if (!trimmed || /^skip$/i.test(trimmed) || /^no$/i.test(trimmed)) {
    return { phone: '', company: '' };
  }
  const phoneMatch = trimmed.match(/(\+?\d[\d\s\-()]{6,}\d)/);
  const phone = phoneMatch ? phoneMatch[1].trim() : '';
  const company = phoneMatch
    ? trimmed.replace(phoneMatch[0], '').replace(/^[\s,|•/-]+|[\s,|•/-]+$/g, '').trim()
    : trimmed;
  return { phone, company };
}

export const LeadChatbot: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [corner, setCorner] = useState<Corner>('bottom-right');
  const [isDragging, setIsDragging] = useState(false);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [hoverCorner, setHoverCorner] = useState<Corner>('bottom-right');

  const [teaserText, setTeaserText] = useState<string>(() => getRouteTeaser(location.pathname));
  const [teaserVisible, setTeaserVisible] = useState(false);
  const [teaserKey, setTeaserKey] = useState(0);

  const [mode, setMode] = useState<ChatMode>('qa');
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [suggestions, setSuggestions] = useState<SuggestedAction[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState('');
  const [draft, setDraft] = useState<LeadDraft>(INITIAL_DRAFT);
  const [userQuestions, setUserQuestions] = useState<string[]>([]);

  const dragStartRef = useRef<{ x: number; y: number; moved: boolean } | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, suggestions, isOpen]);

  useEffect(() => {
    if (isOpen && mode !== 'done' && mode !== 'submitting') {
      inputRef.current?.focus();
    }
  }, [isOpen, mode]);

  // Show contextual popup bubble when route changes
  useEffect(() => {
    const msg = getRouteTeaser(location.pathname);
    setTeaserText(msg);
    setTeaserKey((k) => k + 1);
    setTeaserVisible(false);
    const t = window.setTimeout(() => setTeaserVisible(true), 700);
    return () => window.clearTimeout(t);
  }, [location.pathname]);

  // Update popup bubble as the user scrolls across sections on the page
  useEffect(() => {
    if (typeof window === 'undefined' || isOpen) return;
    let lastMsg = getRouteTeaser(location.pathname);
    let ticking = false;

    const checkSection = () => {
      ticking = false;
      const sections = document.querySelectorAll('main section, section, footer');
      const probeY = window.innerHeight * 0.45;
      for (const el of sections) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const sectionMsg = getSectionTeaser(el) || getRouteTeaser(location.pathname);
          if (sectionMsg && sectionMsg !== lastMsg) {
            lastMsg = sectionMsg;
            setTeaserText(sectionMsg);
            setTeaserKey((k) => k + 1);
            setTeaserVisible(true);
          }
          break;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(checkSection);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname, isOpen]);

  const appendMessage = (
    sender: 'bot' | 'user',
    text: string,
    opts?: { tone?: 'error' | 'success'; link?: { to: string; label: string } }
  ) => {
    const id = nextIdRef.current++;
    setMessages((prev) => [...prev, { id, sender, text, tone: opts?.tone, link: opts?.link }]);
  };

  const resetChat = () => {
    nextIdRef.current = 2;
    setMessages(INITIAL_MESSAGES);
    setSuggestions(INITIAL_SUGGESTIONS);
    setDraft(INITIAL_DRAFT);
    setUserQuestions([]);
    setMode('qa');
    setInput('');
  };

  const startLeadCapture = (inquiryType?: string, label?: string) => {
    setDraft((prev) => ({
      ...prev,
      inquiryType: inquiryType || prev.inquiryType || 'general',
      topicLabel: label || prev.topicLabel || 'Website Chat Inquiry',
    }));
    setSuggestions([]);
    setMode('lead_name');
    appendMessage('bot', "Happy to connect you with our team! What's your full name?");
  };

  const submitLead = async (finalDraft: LeadDraft) => {
    setMode('submitting');
    setSuggestions([]);
    try {
      const summaryLines = [
        'Inquiry captured via Ray (Sentr AI Chatbot)',
        `Topic: ${finalDraft.topicLabel || finalDraft.inquiryType}`,
        `Name: ${finalDraft.fullName}`,
        `Email: ${finalDraft.email}`,
        `Phone: ${finalDraft.phone || 'Not provided'}`,
        `Company: ${finalDraft.company || 'Not provided'}`,
        userQuestions.length ? `Questions asked: ${userQuestions.join(' | ')}` : '',
      ].filter(Boolean);

      const res = await fetch(apiUrl('/api/demo-request/'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: finalDraft.fullName,
          company: finalDraft.company || 'Website Chat',
          email: finalDraft.email,
          phone: finalDraft.phone || 'Not provided',
          industry: finalDraft.inquiryType || 'other',
          requirement: summaryLines.join('\n'),
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const errMsg =
          data.email?.[0] ||
          data.full_name?.[0] ||
          data.detail ||
          data.error ||
          'Could not save your details right now. Please try again.';
        setMode('error');
        appendMessage('bot', errMsg, { tone: 'error' });
        return;
      }
      setMode('done');
      const firstName = finalDraft.fullName.split(' ')[0] || 'there';
      appendMessage(
        'bot',
        `Thanks, ${firstName}! Our team will reach out to you shortly.`,
        { tone: 'success' }
      );
    } catch {
      setMode('error');
      appendMessage('bot', 'Unable to reach our server right now. Please retry in a moment.', {
        tone: 'error',
      });
    }
  };

  const answerQuestion = (questionText: string) => {
    appendMessage('user', questionText);
    setUserQuestions((prev) => [...prev, questionText]);

    const match = matchKnowledge(questionText);
    setDraft((prev) => ({
      ...prev,
      inquiryType: match.inquiryType !== 'general' ? match.inquiryType : prev.inquiryType,
      topicLabel: questionText.slice(0, 60),
    }));

    appendMessage('bot', match.answer, { link: match.link });

    const nextQuestions = userQuestions.length + 1;
    const hasLeadChip = match.suggestions.some((s) => s.startLead);
    const updatedSuggestions = hasLeadChip
      ? match.suggestions
      : [
          ...match.suggestions,
          { label: 'Talk to our team', startLead: true, inquiryType: match.inquiryType },
        ];
    setSuggestions(updatedSuggestions);

    if (nextQuestions === 3) {
      setTimeout(() => {
        appendMessage(
          'bot',
          "If you'd like our team to help you further or send a tailored quote, tap \"Talk to our team\" below anytime!"
        );
      }, 300);
    }
  };

  const handleSuggestionClick = (action: SuggestedAction) => {
    if (action.startLead) {
      appendMessage('user', action.label);
      startLeadCapture(action.inquiryType, action.label);
      return;
    }
    if (action.query) {
      answerQuestion(action.query);
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    if (mode === 'done' || mode === 'submitting') return;
    setInput('');

    if (mode === 'qa') {
      answerQuestion(trimmed);
      return;
    }

    if (mode === 'lead_name') {
      if (trimmed.length < 2) {
        appendMessage('bot', 'Please enter your full name so our team can reach out.', {
          tone: 'error',
        });
        return;
      }
      appendMessage('user', trimmed);
      setDraft((prev) => ({ ...prev, fullName: trimmed }));
      setMode('lead_email');
      const firstName = trimmed.split(' ')[0];
      appendMessage('bot', `Nice to meet you, ${firstName}! What's your work email?`);
      return;
    }

    if (mode === 'lead_email') {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
      appendMessage('user', trimmed);
      if (!emailOk) {
        appendMessage('bot', 'Please enter a valid email address (e.g. you@company.com).', {
          tone: 'error',
        });
        return;
      }
      setDraft((prev) => ({ ...prev, email: trimmed.toLowerCase() }));
      setMode('lead_phone');
      appendMessage('bot', 'Almost done! Share your phone & company (or tap Skip).');
      return;
    }

    if (mode === 'lead_phone') {
      appendMessage('user', trimmed);
      const { phone, company } = parsePhoneAndCompany(trimmed);
      const finalDraft: LeadDraft = { ...draft, phone, company };
      setDraft(finalDraft);
      void submitLead(finalDraft);
    }
  };

  const handleSkipPhone = () => {
    if (mode !== 'lead_phone') return;
    appendMessage('user', 'Skip & Submit');
    const finalDraft: LeadDraft = { ...draft, phone: '', company: '' };
    setDraft(finalDraft);
    void submitLead(finalDraft);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = { x: e.clientX, y: e.clientY, moved: false };
    setHoverCorner(corner);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const start = dragStartRef.current;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!start.moved && Math.hypot(dx, dy) > 6) {
      start.moved = true;
      setIsDragging(true);
    }
    if (start.moved) {
      setDragPos({ x: e.clientX, y: e.clientY });
      setHoverCorner(nearestCorner(e.clientX, e.clientY));
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    if (!start) return;
    if (start.moved) {
      setCorner(nearestCorner(e.clientX, e.clientY));
      setIsDragging(false);
      setDragPos(null);
    } else {
      setIsOpen((prev) => !prev);
    }
  };

  const anchorStyle: React.CSSProperties | undefined =
    isDragging && dragPos
      ? {
        left: dragPos.x - 46,
        top: dragPos.y - 46,
        right: 'auto',
        bottom: 'auto',
      }
      : undefined;

  const placeholder =
    mode === 'qa'
      ? 'Ask a question...'
      : mode === 'lead_name'
        ? 'Your full name...'
        : mode === 'lead_email'
          ? 'you@company.com'
          : mode === 'lead_phone'
            ? '+91 9876543210, Company'
            : mode === 'submitting'
              ? 'Saving...'
              : 'Chat completed';

  return (
    <div className="lead-bot-root" aria-live="polite">
      {isDragging && (
        <>
          {(['top-left', 'top-right', 'bottom-left', 'bottom-right'] as Corner[]).map((c) => (
            <div
              key={c}
              className={`lead-bot-zone lead-bot-zone--${c}${hoverCorner === c ? ' lead-bot-zone--active' : ''}`}
              aria-hidden="true"
            />
          ))}
        </>
      )}

      <div
        className={`lead-bot-anchor lead-bot-anchor--${corner}${isDragging ? ' lead-bot-anchor--dragging' : ''}`}
        style={anchorStyle}
      >
        {isOpen && !isDragging && (
          <section className="lead-bot-panel" role="dialog" aria-label="Ray — Sentr AI Assistant">
            <header className="lead-bot-header">
              <div className="lead-bot-header__brand">
                <img src={robotGif} alt="Ray" className="lead-bot-header__avatar" />
                <div>
                  <h2 className="lead-bot-header__title">Ray</h2>
                  <span className="lead-bot-header__meta">
                    <span className="lead-bot-header__dot" aria-hidden="true" />
                    Sentr AI Assistant
                  </span>
                </div>
              </div>
              <div className="lead-bot-header__actions">
                <button
                  type="button"
                  className="lead-bot-close"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close chat"
                >
                  ×
                </button>
              </div>
            </header>

            <div className="lead-bot-messages">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`lead-bot-msg lead-bot-msg--${m.sender}${m.tone ? ` lead-bot-msg--${m.tone}` : ''}`}
                >
                  <div>{m.text}</div>
                  {m.link && (
                    <Link to={m.link.to} className="lead-bot-msg__link" onClick={() => setIsOpen(false)}>
                      {m.link.label} →
                    </Link>
                  )}
                </div>
              ))}

              {mode === 'qa' && suggestions.length > 0 && (
                <div className="lead-bot-suggest-wrap">
                  <span className="lead-bot-suggest-label">Suggested questions</span>
                  <div className="lead-bot-quick">
                    {suggestions.map((opt) => (
                      <button
                        key={opt.label}
                        type="button"
                        className={`lead-bot-chip${opt.startLead ? ' lead-bot-chip--cta' : ''}`}
                        onClick={() => handleSuggestionClick(opt)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {mode === 'lead_phone' && (
                <div className="lead-bot-quick">
                  <button type="button" className="lead-bot-chip" onClick={handleSkipPhone}>
                    Skip &amp; Submit
                  </button>
                </div>
              )}

              {mode === 'error' && (
                <div className="lead-bot-quick">
                  <button type="button" className="lead-bot-chip" onClick={() => void submitLead(draft)}>
                    Retry Submit
                  </button>
                  <button type="button" className="lead-bot-chip" onClick={resetChat}>
                    Start Over
                  </button>
                </div>
              )}

              {mode === 'done' && (
                <div className="lead-bot-quick">
                  <button type="button" className="lead-bot-chip" onClick={resetChat}>
                    Ask Another Question
                  </button>
                </div>
              )}

              <div ref={endRef} />
            </div>

            <form className="lead-bot-input-bar" onSubmit={handleSend}>
              <input
                ref={inputRef}
                type={mode === 'lead_email' ? 'email' : 'text'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={mode === 'done' || mode === 'submitting' || mode === 'error'}
                placeholder={placeholder}
                className="lead-bot-input"
                aria-label="Chat message"
              />
              <button
                type="submit"
                className="lead-bot-send"
                disabled={mode === 'done' || mode === 'submitting' || mode === 'error' || !input.trim()}
                aria-label="Send message"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </form>
          </section>
        )}

        {!isOpen && !isDragging && teaserVisible && teaserText && (
          <div key={teaserKey} className="lead-bot-bubble" role="status">
            <button
              type="button"
              className="lead-bot-bubble__text"
              onClick={() => setIsOpen(true)}
            >
              {teaserText}
            </button>
            <button
              type="button"
              className="lead-bot-bubble__close"
              onClick={() => setTeaserVisible(false)}
              aria-label="Dismiss tip"
            >
              ×
            </button>
          </div>
        )}

        <button
          type="button"
          className="lead-bot-launcher"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          aria-label={isOpen ? 'Close Ray (drag to move corners)' : 'Chat with Ray (drag to move corners)'}
        >
          <img src={robotGif} alt="Ray — Sentr AI Assistant" className="lead-bot-launcher__gif" />
          <span className="lead-bot-launcher__status" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
