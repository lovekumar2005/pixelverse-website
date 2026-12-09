import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RotateCcw,
  Minus,
  MessageSquareCode,
  Zap,
} from "lucide-react";

const N8N_WEBHOOK_URL = "https://loveaswani.app.n8n.cloud/webhook/pixelverse-chatbot";

function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const [sessionId, setSessionId] = useState(
    () => `pixelverse-${crypto.randomUUID()}`
  );

  const initialMessage = {
    role: "bot",
    text: "Hello! Welcome to PixelVerse ✨ I'm your AI assistant. How can I help elevate your digital presence today? 🚀",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };

  const [messages, setMessages] = useState([initialMessage]);

  const quickQuestions = [
    { text: "What services do you offer?", emoji: "🚀" },
    { text: "Tell me about AI automation", emoji: "🤖" },
    { text: "I want to build a website", emoji: "💻" },
    { text: "I want to discuss a project", emoji: "📅" },
  ];

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  const handleReset = () => {
    setSessionId(`pixelverse-${crypto.randomUUID()}`);
    setMessages([
      {
        ...initialMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  };

  const handleSend = async (text = message) => {
    const userMessage = text.trim();
    if (!userMessage || isLoading) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessage("");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage, time: currentTime },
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
          text: data.reply || "Sorry, I couldn't generate a response.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } catch (error) {
      console.error("Chatbot error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "⚠️ Connection issue. Please check your internet or try again shortly.",
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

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
            {/* Top highlight bar */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 opacity-90" />

            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner backdrop-blur-md">
                <Bot size={22} className="text-white" />
                {/* Live Status Indicator */}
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
                    className={`flex max-w-[76%] flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      style={{ padding: "12px 16px" }}
                      className={`rounded-2xl text-[13px] leading-relaxed shadow-[0_4px_16px_rgba(0,0,0,0.2)] ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-r from-[#6366f1] to-[#4f46e5] text-white"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.06] text-slate-100"
                      }`}
                    >
                      {msg.text}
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

            {/* Suggested Topics Chips */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-3 border-t border-white/5">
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
                      className="w-full text-left text-xs font-semibold text-slate-200 rounded-xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:translate-x-1.5 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white flex items-center gap-2.5 active:scale-[0.98]"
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
            <p className="mt-2 text-center text-[10px] text-slate-500 tracking-wider">
              Powered by PixelVerse AI • 24/7 Intelligent Support
            </p>
          </div>
        </div>
      )}

      {/* Floating Toggle Button (Only shown when chat is closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            boxShadow: "0 12px 28px -4px rgba(99, 102, 241, 0.5), 0 0 20px rgba(99, 102, 241, 0.2)",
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
