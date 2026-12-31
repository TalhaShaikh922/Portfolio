import { useState, useRef, useEffect } from "react";
import { X, Send, Bot, User, RotateCcw, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  role: "user" | "assistant";
  content: string;
  suggestions?: string[];
  isError?: boolean;
}

interface ChatBotProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content:
    "Hi! I'm Talha's AI portfolio assistant. I can help you explore his projects, technical skills, education, research and experience. Whether you're a recruiter, developer or just curious about his work, feel free to ask me anything.",
};

const SUGGESTED_QUESTIONS = [
  "Tell me about Talha.",
  "Explore his projects.",
  "What are his technical skills?",
  "Tell me about his experience.",
  "How can I contact him?",
];

// Parse optional [SUGGESTIONS: A | B | C] from assistant response
function extractSuggestions(raw: string): { cleanText: string; suggestions: string[] } {
  const match = raw.match(/\[SUGGESTIONS:\s*([^\]]+)\]\s*$/i);
  if (!match) return { cleanText: raw.trim(), suggestions: [] };
  const cleanText = raw.slice(0, match.index).trim();
  const suggestions = match[1]
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);
  return { cleanText, suggestions };
}
// Safe link validator: only allow http(s) and mailto:ts360945@gmail.com
function isSafeUrl(url: string): boolean {
  if (url.startsWith("mailto:ts360945@gmail.com")) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

// Render plain text with safe clickable markdown links [label](url)
function renderSafeContent(text: string) {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const url = match[2];
    if (isSafeUrl(url)) {
      parts.push(
        <a
          key={match.index}
          href={url}
          target={url.startsWith("mailto:") ? undefined : "_blank"}
          rel={url.startsWith("mailto:") ? undefined : "noopener noreferrer"}
          className="text-cyan-300 underline underline-offset-2 hover:text-cyan-200 transition-colors"
        >
          {label}
        </a>
      );
    } else {
      parts.push(label);
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

export const ChatBot = ({ isOpen, onClose }: ChatBotProps) => {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [lastFailedInput, setLastFailedInput] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim();
    if (!text || isLoading) return;

    const userMessage: Message = { role: "user", content: text };
    const historyToSend = messages
      .filter((m) => !m.isError)
      .slice(-10)
      .map(({ role, content }) => ({ role, content }));

    setMessages((prev) => [...prev, userMessage]);
    if (!overrideText) setInput("");
    setLastFailedInput(null);
    setIsLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke("resume-chat", {
        body: { message: text, history: historyToSend },
      });

      if (error || data?.error || !data?.response) {
        throw new Error(data?.error || "Unable to reach the assistant right now.");
      }

      const { cleanText, suggestions } = extractSuggestions(data.response);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: cleanText, suggestions },
      ]);
    } catch {
      setLastFailedInput(text);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "I'm having trouble connecting right now. Please try again.",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewChat = () => {
    setMessages([INITIAL_MESSAGE]);
    setInput("");
    setLastFailedInput(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!isOpen) return null;

  const hasUserMessages = messages.some((m) => m.role === "user");

  return (
    <div
      className="fixed bottom-20 right-4 sm:bottom-8 sm:right-8 z-50 w-[calc(100vw-2rem)] sm:w-[390px]"
      role="dialog"
      aria-label="Talha's AI Portfolio Assistant"
      style={{ animation: "scale-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards" }}
    >
      <div
        className="rounded-2xl overflow-hidden flex flex-col border border-white/10 bg-[#0D0D10]/95 backdrop-blur-xl"
        style={{
          boxShadow: "0 24px 64px rgba(0,0,0,0.75)",
          maxHeight: "min(560px, calc(100vh - 3rem))",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-cyan-400/10 border border-cyan-400/20">
              <Bot className="w-4 h-4 text-cyan-300" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Talha&apos;s AI Assistant</p>
              <p className="text-[11px] text-[#8E8E8E]">Portfolio Assistant</p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleNewChat}
              title="New conversation"
              aria-label="New conversation"
              className="w-7 h-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close chat"
              className="w-7 h-7 flex items-center justify-center rounded-lg text-white/50 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          aria-live="polite"
          className="flex-1 overflow-y-auto p-4 space-y-3"
          style={{ maxHeight: "380px" }}
        >
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              {msg.role === "assistant" && (
                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-cyan-400/10 border border-cyan-400/20">
                  <Bot className="w-3 h-3 text-cyan-300" />
                </div>
              )}

              <div
                className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed whitespace-pre-wrap ${
                  msg.role === "user"
                    ? "bg-cyan-400/15 border border-cyan-400/25 text-white"
                    : msg.isError
                    ? "bg-red-500/10 border border-red-500/25 text-red-200"
                    : "bg-white/[0.04] border border-white/[0.08] text-[#D4D4D8]"
                }`}
              >
                {msg.role === "assistant" ? renderSafeContent(msg.content) : msg.content}

                {msg.isError && lastFailedInput && (
                  <button
                    onClick={() => sendMessage(lastFailedInput)}
                    className="mt-2 flex items-center gap-1 text-[11px] text-cyan-300 hover:text-cyan-200"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Retry
                  </button>
                )}
              </div>

              {msg.role === "user" && (
                <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 bg-white/[0.08] border border-white/10">
                  <User className="w-3 h-3 text-white/70" />
                </div>
              )}
            </div>
          ))}

          {/* Suggested questions before first user message */}
          {!hasUserMessages && !isLoading && (
            <div className="pt-2 flex flex-wrap gap-1.5">
              {SUGGESTED_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="text-[11px] px-2.5 py-1.5 rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-cyan-400/35 hover:bg-cyan-400/10 transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Contextual follow-up suggestion chips */}
          {!isLoading &&
            messages.length > 1 &&
            messages[messages.length - 1].role === "assistant" &&
            (messages[messages.length - 1].suggestions?.length ?? 0) > 0 && (
              <div className="pt-1 flex flex-wrap gap-1.5 pl-8">
                {messages[messages.length - 1].suggestions!.map((s) => (
                  <button
                    key={s}
                    onClick={() => sendMessage(s)}
                    className="text-[11px] px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.03] text-white/70 hover:text-white hover:border-cyan-400/35 hover:bg-cyan-400/10 transition-colors text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-white/50 pl-8">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300/70 animate-pulse" />
              <span>Thinking...</span>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="p-3 border-t border-white/[0.08] bg-[#09090B]/80">
          <div className="flex items-end gap-2">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about Talha's projects, skills..."
              disabled={isLoading}
              aria-label="Message input"
              className="flex-1 resize-none rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-cyan-400/40 disabled:opacity-50"
            />
            <button
              onClick={() => sendMessage()}
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
              className="p-2.5 rounded-xl bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 hover:bg-cyan-400/25 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
