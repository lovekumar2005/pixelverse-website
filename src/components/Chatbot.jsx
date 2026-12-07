import { useState, useRef, useEffect } from "react";
import {
  MessageCircle,
  X,
  Send,
  Bot,
  User,
  Sparkles,
  RotateCcw
} from "lucide-react";

const N8N_WEBHOOK_URL = "https://lovekumar.app.n8n.cloud/webhook-test/pixelverse-chatbot";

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
    text: "Hello! Welcome to PixelVerse ✨ I'm your AI assistant. How can I help elevate your digital presence today?",
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  const [messages, setMessages] = useState([initialMessage]);

  const quickQuestions = [
    "🚀 What services do you offer?",
    "🤖 Tell me about AI automation",
    "💻 I want to build a website",
    "📅 I want to discuss a project"
  ];

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  const handleReset = () => {
    setSessionId(`pixelverse-${crypto.randomUUID()}`);
    setMessages([
      {
        ...initialMessage,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  };

  const handleSend = async (text = message) => {
    const userMessage = text.trim();
    if (!userMessage || isLoading) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    setMessage("");
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage, time: currentTime }
    ]);
    setIsLoading(true);

    try {
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMessage,
          sessionId: sessionId
        })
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
            minute: "2-digit"
          })
        }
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
            minute: "2-digit"
          })
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans antialiased">
      {/* Chat Window */}
      {isOpen && (
        <div
          style={{
            height: "620px",
            maxHeight: "calc(100vh - 48px)",
            boxShadow:
              "0 25px 50px -12px rgba(0, 0, 0, 0.75), 0 0 30px rgba(124, 58, 237, 0.25)"
          }}
          className="flex w-[380px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0c0c18]/95 backdrop-blur-xl transition-all duration-300"
        >
          {/* Header */}
          <div
            style={{ padding: "16px 20px" }}
            className="relative flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600"
          >
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 shadow-inner backdrop-blur-md">
                <Bot size={22} className="text-white" />
                {/* Live Green Status Dot */}
                <span className="absolute -bottom-0.5 -right-0.5 flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex h-3 w-3 rounded-full border-2 border-indigo-700 bg-emerald-400"></span>
                </span>
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-base font-bold tracking-wide text-white">
                    PixelVerse AI
                  </h3>
                  <Sparkles size={14} className="text-amber-300" />
                </div>
                <p className="text-xs font-medium text-violet-100/80">
                  Typically replies instantly
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                onClick={handleReset}
                title="Reset Conversation"
                style={{ padding: "8px" }}
                className="rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <RotateCcw size={17} />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                title="Close Chat"
                style={{ padding: "8px" }}
                className="rounded-xl text-white/80 transition hover:bg-white/15 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div
            style={{ padding: "20px 16px" }}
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
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white shadow-md">
                      <Bot size={16} />
                    </div>
                  )}

                  <div
                    className={`flex max-w-[78%] flex-col ${
                      isUser ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      style={{ padding: "12px 16px" }}
                      className={`rounded-2xl text-[13.5px] leading-relaxed shadow-sm ${
                        isUser
                          ? "rounded-br-sm bg-gradient-to-r from-violet-600 to-indigo-600 text-white"
                          : "rounded-bl-sm border border-white/10 bg-white/[0.07] text-gray-100"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="mt-1 px-1 text-[10px] text-gray-500">
                      {msg.time}
                    </span>
                  </div>

                  {isUser && (
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/10 text-gray-300">
                      <User size={15} />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Animated Typing Dots */}
            {isLoading && (
              <div className="flex items-end gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
                  <Bot size={16} />
                </div>
                <div
                  style={{ padding: "14px 18px" }}
                  className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-white/10 bg-white/[0.07]"
                >
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.3s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400 [animation-delay:-0.15s]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-violet-400"></span>
                </div>
              </div>
            )}

            {/* Quick Questions Chips */}
            {messages.length === 1 && !isLoading && (
              <div className="pt-3">
                <p className="mb-2.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-gray-400">
                  Suggested Topics
                </p>
                <div className="flex flex-col gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      disabled={isLoading}
                      onClick={() => handleSend(question)}
                      style={{ padding: "10px 14px" }}
                      className="w-full rounded-xl border border-white/10 bg-white/[0.03] text-left text-xs font-medium text-gray-200 transition-all hover:translate-x-1 hover:border-violet-500/50 hover:bg-violet-500/15 hover:text-white"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <div
            style={{ padding: "14px 16px" }}
            className="border-t border-white/10 bg-[#090912]"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] p-1.5 transition-colors focus-within:border-violet-500/70 focus-within:bg-white/[0.08]"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ask PixelVerse AI anything..."
                disabled={isLoading}
                style={{ padding: "8px 12px" }}
                className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                disabled={isLoading || !message.trim()}
                style={{ padding: "10px" }}
                className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md transition-all hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send size={16} />
              </button>
            </form>
            <p className="mt-2 text-center text-[10px] text-gray-500">
              Powered by PixelVerse AI
            </p>
          </div>
        </div>
      )}

      {/* Floating Toggle Button (Only shown when chat is closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          style={{
            boxShadow: "0 10px 25px -5px rgba(124, 58, 237, 0.5)"
          }}
          className="group ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white transition-all duration-300 hover:scale-105 hover:from-violet-500 hover:to-indigo-500 active:scale-95"
        >
          <MessageCircle
            size={24}
            className="transition-transform duration-200 group-hover:rotate-12"
          />
        </button>
      )}
    </div>
  );
}

export default Chatbot;