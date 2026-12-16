import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bot,
  Loader2,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { trackEvent } from '../utils/analytics';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './FloatingWhatsApp';
import { EASE_ARCHITECTURAL } from './MotionPrimitives';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isError?: boolean;
}

const STARTER_PROMPTS = [
  'What are your residential construction rates?',
  'Which Lucknow roads do you cover for sales mandates?',
  'How do I book a free consultation?',
  'Where is the VS Buildscape office?',
];

const INITIAL_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Hello! Ask me about VS Buildscape residential construction packages, architectural planning, interiors, or our real estate sales mandates on Lucknow-Kanpur, Raebareli, and Sultanpur Roads.',
};

export function FloatingQuickActions() {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [sending, setSending] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (chatOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 60);
      return () => clearTimeout(timer);
    }
  }, [chatOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, sending]);

  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setChatOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [chatOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || sending) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInputValue('');
    setSending(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => !m.isError)
            .map((m) => ({ role: m.role, text: m.text })),
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        message?: string;
      } | null;

      if (!response.ok || !data?.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'assistant',
            text:
              data?.message ||
              'Unable to complete your request right now. Please message us on WhatsApp or call +91 9919833592.',
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply as string,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'assistant',
          text: 'Network error reaching the assistant. Please message us directly on WhatsApp or call +91 9919833592.',
          isError: true,
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(inputValue);
  };

  return (
    <>
      {/* Chatbot Quick Drawer */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_ARCHITECTURAL }}
            role="dialog"
            aria-label="VS Buildscape Assistant Chat"
            className="fixed bottom-24 right-5 sm:right-20 sm:bottom-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[376px] max-h-[min(520px,calc(100vh-8rem))] rounded-[24px] bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 shadow-[0_24px_60px_-16px_rgba(11,11,15,0.3)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#0B0B0F] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-full bg-[var(--brand-accent)] text-white inline-flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">
                    VS Buildscape Assistant
                  </p>
                  <p className="text-[11px] text-[#C9CCD2] truncate">
                    Lucknow Property &amp; Build Guide
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={SITE_CONFIG.phoneHref}
                  onClick={() =>
                    trackEvent('phone_click', { location: 'chatbot_header' })
                  }
                  aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
                  title="Call Now"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[var(--brand-accent)] text-white inline-flex items-center justify-center transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('whatsapp_click', { location: 'chatbot_header' })
                  }
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp"
                  className="w-8 h-8 rounded-full bg-[#1F9D55] hover:bg-[#198346] text-white inline-flex items-center justify-center transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close chat assistant"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FBFCFE] dark:bg-[#0B0B0F]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#0B0B0F] dark:bg-[var(--brand-accent)] text-white rounded-br-sm'
                        : msg.isError
                          ? 'bg-[#FFF0F0] dark:bg-red-950/60 border border-[#FECACA] dark:border-red-800/70 text-[#7F1D1D] dark:text-red-200 rounded-bl-sm'
                          : 'bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 text-[#2F3033] dark:text-[#D1D5DB] rounded-bl-sm'
                    }`}
                  >
                    <p className="whitespace-pre-line">{msg.text}</p>
                    {msg.isError && (
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        <a
                          href={buildWhatsAppUrl()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#1F9D55] text-white px-3 py-1.5 text-xs font-semibold hover:bg-[#198346] transition-colors"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                        <a
                          href={SITE_CONFIG.phoneHref}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0B0F] text-white px-3 py-1.5 text-xs font-semibold hover:bg-[var(--brand-accent)] transition-colors"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Call Now</span>
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !sending && (
                <div className="pt-1 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#2F3033] dark:text-[#D1D5DB]">
                    Quick Questions
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {STARTER_PROMPTS.map((promptText) => (
                      <button
                        key={promptText}
                        type="button"
                        onClick={() => void sendMessage(promptText)}
                        className="text-left text-xs font-medium text-[#0B0B0F] dark:text-white bg-white dark:bg-[#14161D] hover:bg-[var(--brand-accent-tint)] border border-[#E5E8EC] dark:border-white/12 hover:border-[var(--brand-accent)] rounded-xl px-3 py-2 transition-colors cursor-pointer"
                      >
                        {promptText}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sending && (
                <div className="flex justify-start">
                  <div className="inline-flex items-center gap-2 rounded-2xl rounded-bl-sm bg-white dark:bg-[#14161D] border border-[#E5E8EC] dark:border-white/12 px-3.5 py-2.5 text-xs font-medium text-[#2F3033] dark:text-[#D1D5DB]">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--brand-accent)]" />
                    <span>Thinking...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Composer */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-white dark:bg-[#14161D] border-t border-[#E5E8EC] dark:border-white/12 flex items-center gap-2"
            >
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about rates, mandates, or Lucknow..."
                maxLength={500}
                disabled={sending}
                className="flex-1 min-w-0 rounded-full border border-[#E5E8EC] dark:border-white/15 bg-[#F7F9FC] dark:bg-[#0E1015] px-3.5 py-2 text-sm text-[#0B0B0F] dark:text-white placeholder-[#6B7280] dark:placeholder-[#9CA3AF] focus:outline-none focus:border-[var(--brand-accent)]"
              />
              <button
                type="submit"
                disabled={sending || !inputValue.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-[var(--brand-accent)] hover:bg-[var(--brand-accent-deep)] disabled:opacity-50 text-white inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-Right Circular Quick Actions Stack */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        {/* Quick Call Circular CTA */}
        <a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call ${SITE_CONFIG.brandName} at ${SITE_CONFIG.phoneDisplay}`}
          title={`Call ${SITE_CONFIG.phoneDisplay}`}
          onClick={() =>
            trackEvent('phone_click', { location: 'floating_button' })
          }
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0B0B0F] hover:bg-[var(--brand-accent)] text-white border border-white/15 shadow-lg inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* Quick WhatsApp Circular CTA */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat with ${SITE_CONFIG.brandName} on WhatsApp`}
          title="WhatsApp Us"
          onClick={() =>
            trackEvent('whatsapp_click', { location: 'floating_button' })
          }
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0B0B0F] hover:bg-[var(--brand-accent)] text-white border border-white/15 shadow-lg inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
        >
          <WhatsAppIcon className="w-5 h-5" />
        </a>

        {/* Quick Chatbot Circular CTA */}
        <button
          type="button"
          onClick={() => {
            setChatOpen((prev) => {
              const next = !prev;
              if (next) trackEvent('chatbot_open', { location: 'floating_button' });
              return next;
            });
          }}
          aria-label={chatOpen ? 'Close chat assistant' : 'Open VS Buildscape chat assistant'}
          aria-expanded={chatOpen}
          title="Ask VS Buildscape"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#0B0B0F] hover:bg-[var(--brand-accent)] text-white border border-white/15 shadow-lg inline-flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent)]"
        >
          {chatOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Bot className="w-5 h-5" />
          )}
        </button>
      </div>
    </>
  );
}
