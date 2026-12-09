
import { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RotateCcw,
} from "lucide-react";

const N8N_WEBHOOK_URL =
  "https://loveaswani.app.n8n.cloud/webhook/pixelverse-chatbot";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const [sessionId, setSessionId] = useState(
    () => `pixelverse-${crypto.randomUUID()}`
  );

  const getCurrentTime = () =>
    new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

  const initialMessage = {
    role: "bot",
    text: "Hello! Welcome to PixelVerse ✨ I'm your AI assistant. How can I help elevate your digital presence today? 🚀",
    time: getCurrentTime(),
  };

  const [messages, setMessages] = useState([initialMessage]);

  const quickQuestions = [
    { text: "What services do you offer?", emoji: "🚀" },
    { text: "Tell me about AI automation", emoji: "🤖" },
    { text: "I want to build a website", emoji: "💻" },
    { text: "I want to discuss a project", emoji: "📅" },
  ];

  // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading, isOpen]);

  // Reset conversation
  const handleReset = () => {
    setSessionId(`pixelverse-${crypto.randomUUID()}`);
    setMessage("");
    setIsLoading(false);

    setMessages([
      {
        ...initialMessage,
        time: getCurrentTime(),
      },
    ]);
  };

  // Send message to n8n
  const handleSend = async (text = message) => {
    const userMessage = text.trim();

    if (!userMessage || isLoading) return;

    setMessage("");

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        text: userMessage,
        time: getCurrentTime(),
      },
    ]);

    setIsLoading(true);

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId,
        }),
      });

      if (!response.ok) {
        throw new Error("Unable to connect to chatbot.");
      }

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            typeof data.reply === "string" && data.reply.trim()
              ? data.reply
              : "Sorry, I couldn't generate a response.",
          time: getCurrentTime(),
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "⚠️ Connection issue. Please check your internet or try again shortly.",
          time: getCurrentTime(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Render Markdown in AI responses
  const renderBotMessage = (content) => (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ node, ...props }) => (
          <a
            {...props}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 underline underline-offset-4 hover:text-sky-300 break-all"
          />
        ),

        code: ({ node, className, children, ...props }) => {
          const isBlock = className?.includes("language-");

          return (
            <code
              {...props}
              className={
                isBlock
                  ? "font-mono text-xs"
                  : "rounded-md bg-white/10 px-1.5 py-0.5 text-sky-300 font-mono text-xs"
              }
            >
              {children}
            </code>
          );
        },

        pre: ({ children }) => (
          <pre className="my-3 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-3 text-xs leading-relaxed">
            {children}
          </pre>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans antialiased select-none">

      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            height: "640px",
            maxHeight: "calc(100vh - 48px)",
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 40px rgba(139, 92, 246, 0.25)",
          }}
          className="flex w-[385px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#090915]/95 backdrop-blur-2xl transition-all duration-300"
        >

          {/* Header */}
          <div
            style={{ padding: "16px 20px" }}
            className="relative flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#6d28d9] via-[#4f46e5] to-[#2563eb]"
          >
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 opacity-90" />

            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner backdrop-blur-md">
                <Bot size={22} className="text-white" />

                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-[#581c87] bg-emerald-400"></span>
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-sm font-extrabold tracking-wide text-white">
                    PixelVerse AI
                  </h3>
                  <Sparkles size={13} className="text-amber-300 animate-pulse" />
                </div>

                <p className="text-[10px] font-medium text-violet-100/80">
                  Typically replies instantly
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Reset Conversation"
                style={{ padding: "8px" }}
                className="rounded-xl text-white/80 transition-all duration-200 hover:bg-white/15 hover:text-white active:scale-90"
              >
                <RotateCcw size={16} />
              </button>

              <button
                onClick={() => setIsOpen(false)}
                title="Minimize Chat"
                style={{ padding: "8px" }}
                className="rounded-xl text-white/80 transition-all duration-200 hover:bg-white/15 hover:text-white active:scale-90"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            style={{ padding: "20px 18px" }}
            className="flex-1 space-y-4 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
          >
            {messages.map((msg, index) => {
              const isUser = msg.role === "user";

              return (
                <div
                  key={index}
                  className={`flex items-end gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] text-white shadow-md">
                      <Bot size={15} />
                    </div>
                  )}

                  <div
                    className={`flex max-w-[76%] min-w-0 flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      style={{ padding: "12px 16px" }}
                      className={`min-w-0 break-words rounded-2xl text-[13px] leading-relaxed shadow-[0_4px_16px_rgba(0,0,0,0.2)] ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-slate-100"
                      }`}
                    >
                      {isUser ? (
                        msg.text
                      ) : (
                        <div
                          className="
                            [&_p]:mb-2.5
                            [&_p:last-child]:mb-0
                            [&_strong]:font-bold
                            [&_strong]:text-white
                            [&_em]:italic
                            [&_ul]:my-2
                            [&_ul]:list-disc
                            [&_ul]:pl-5
                            [&_ol]:my-2
                            [&_ol]:list-decimal
                            [&_ol]:pl-5
                            [&_li]:mb-1
                            [&_h1]:mb-2
                            [&_h1]:mt-3
                            [&_h1]:text-base
                            [&_h1]:font-bold
                            [&_h2]:mb-2
                            [&_h2]:mt-3
                            [&_h2]:text-sm
                            [&_h2]:font-bold
                            [&_h3]:mb-1.5
                            [&_h3]:mt-2
                            [&_h3]:font-bold
                            [&_blockquote]:my-2
                            [&_blockquote]:border-l-2
                            [&_blockquote]:border-violet-400
                            [&_blockquote]:pl-3
                            [&_blockquote]:text-slate-300
                            [&_hr]:my-3
                            [&_hr]:border-white/10
                            [&_table]:my-2
                            [&_table]:w-full
                            [&_th]:border
                            [&_th]:border-white/10
                            [&_th]:bg-white/10
                            [&_th]:p-2
                            [&_td]:border
                            [&_td]:border-white/10
                            [&_td]:p-2
                          "
                        >
                          {renderBotMessage(msg.text)}
                        </div>
                      )}
                    </div>

                    <span className="mt-1 px-1 text-[9.5px] font-medium text-slate-500">
                      {msg.time}
                    </span>
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.08] text-slate-300">
                      <User size={15} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Animated Typing Dots */}
            {isLoading && (
              <div className="flex items-end gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-gradient-to-br from-[#7c3aed] to-[#4f46e5] text-white">
                  <Bot size={15} />
                </div>

                <div
                  style={{ padding: "12px 18px" }}
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.06]"
                >
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.3s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400 [animation-delay:-0.15s]"></span>
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-sky-400"></span>
                </div>
              </div>
            )}

            {/* Suggested Topics */}
            {messages.length === 1 && !isLoading && (
              <div className="border-t border-white/5 pt-3">
                <p className="mb-2.5 flex items-center gap-1.5 px-1 text-[11px] font-extrabold uppercase tracking-widest text-slate-400">
                  <Sparkles size={12} className="text-amber-400" />
                  <span>Suggested Topics</span>
                </p>

                <div className="flex flex-col gap-2">
                  {quickQuestions.map((q, index) => (
                    <button
                      key={index}
                      disabled={isLoading}
                      onClick={() => handleSend(q.text)}
                      style={{ padding: "11px 16px" }}
                      className="flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-left text-xs font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:translate-x-1.5 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white active:scale-[0.98]"
                    >
                      <span className="shrink-0">{q.emoji}</span>
                      <span>{q.text}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div
            style={{ padding: "14px 18px" }}
            className="border-t border-white/10 bg-[#07070f]"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 transition-all duration-200 focus-within:border-sky-400/50 focus-within:bg-white/[0.07] focus-within:ring-1 focus-within:ring-sky-400/20"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask PixelVerse AI anything..."
                disabled={isLoading}
                style={{ padding: "8px 12px" }}
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500 disabled:cursor-not-allowed"
              />

              <button
                type="submit"
                disabled={isLoading || !message.trim()}
                style={{ width: "36px", height: "36px" }}
                className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white shadow-md transition-all duration-200 hover:brightness-110 active:scale-95 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:brightness-100"
              >
                <Send size={15} />
              </button>
            </form>

            <p className="mt-2 text-center text-[10px] tracking-wider text-slate-500">
              Powered by PixelVerse AI • 24/7 Intelligent Support
            </p>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            boxShadow:
              "0 12px 28px -4px rgba(99, 102, 241, 0.5), 0 0 20px rgba(99, 102, 241, 0.2)",
          }}
          className="group flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/30 bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white transition-all duration-300 hover:scale-105 hover:border-violet-300/40 hover:brightness-110 active:scale-95"
        >
          <MessageCircle
            size={24}
            className="transition-transform duration-300 group-hover:rotate-12"
          />
        </button>
      )}
    </div>
  );
}

export default Chatbot;
