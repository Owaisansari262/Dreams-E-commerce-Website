import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, LifeBuoy } from "lucide-react";
import { Textarea, Select } from "./FormField";
import { sendSupportMessage } from "../../services/supportChatService";

const TOPICS = [
  "Product issue",
  "Order issue",
  "Payment problem",
  "Delivery problem",
  "Website problem",
  "General complaint",
];

const STORAGE_KEY = "dnt_support_chat_v1";

function readHistory() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeHistory(messages) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch {
    /* storage unavailable this session */
  }
}

const WELCOME_MESSAGE = {
  id: "welcome",
  from: "support",
  text: "Hi! Facing an issue with a product, order, payment, or delivery — or something else? Pick a topic below and tell us what's going on.",
};

export default function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(() => {
    const history = readHistory();
    return history.length ? history : [WELCOME_MESSAGE];
  });
  const [sending, setSending] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    writeHistory(messages);
  }, [messages]);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  async function handleSend() {
    const trimmed = message.trim();
    if (!trimmed || sending) return;

    const userMsg = { id: `u-${Date.now()}`, from: "customer", text: trimmed, topic };
    setMessages((prev) => [...prev, userMsg]);
    setMessage("");
    setSending(true);

    try {
      const res = await sendSupportMessage({
        topic,
        message: trimmed,
        pageUrl: window.location.pathname,
      });
      setMessages((prev) => [
        ...prev,
        { id: `s-${Date.now()}`, from: "support", text: `${res.reply} (Ref: ${res.ticketId})` },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: `err-${Date.now()}`, from: "support", text: "Sorry, that didn't send. Please try again in a moment." },
      ]);
    } finally {
      setSending(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <>
      {/* Floating trigger button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close support chat" : "Open support chat"}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-accent text-bg shadow-raised flex items-center justify-center hover:bg-accent-hover transition-all duration-200 hover:scale-105"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {/* Chat panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Customer support chat"
          className="fixed z-40 bottom-[calc(5rem+1.5rem)] right-5 left-5 sm:left-auto sm:w-[380px] max-h-[min(70vh,560px)] flex flex-col card shadow-raised overflow-hidden animate-fade-up"
        >
          {/* Header */}
          <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-border bg-surface-2 shrink-0">
            <div className="w-8 h-8 rounded-full bg-accent-dim text-accent flex items-center justify-center shrink-0">
              <LifeBuoy size={16} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text leading-tight">Need help?</p>
              <p className="text-xs text-text-muted leading-tight">Usually replies within a few minutes</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="ml-auto p-1.5 rounded-md text-text-muted hover:text-text hover:bg-surface-3 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-[180px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[85%] px-3.5 py-2.5 rounded-lg text-sm leading-relaxed ${
                  m.from === "customer"
                    ? "ml-auto bg-accent text-bg rounded-br-sm"
                    : "mr-auto bg-surface-3 text-text rounded-bl-sm"
                }`}
              >
                {m.text}
              </div>
            ))}
            {sending && (
              <div className="mr-auto bg-surface-3 text-text-muted text-sm px-3.5 py-2.5 rounded-lg rounded-bl-sm">
                Sending…
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t border-border p-3 space-y-2 shrink-0 bg-surface-2">
            <Select value={topic} onChange={(e) => setTopic(e.target.value)} className="!h-9 text-xs">
              {TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Select>
            <div className="flex items-end gap-2">
              <Textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe your issue…"
                rows={2}
                className="!py-2 text-sm flex-1"
              />
              <button
                type="button"
                onClick={handleSend}
                disabled={!message.trim() || sending}
                aria-label="Send message"
                className="w-10 h-10 rounded-md bg-accent text-bg flex items-center justify-center hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:pointer-events-none shrink-0"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
