import { Link } from "react-router-dom";
import {
  Bot,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  Users,
  Sparkles,
  Camera,
  Code2,
  Box,
  Gamepad2,
} from "lucide-react";

function ChatFlow() {
  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  const capabilities = [
    {
      name: "AI-Powered Business Chatbots",
      detail:
        "Custom-trained conversational assistants embedded on your website to answer FAQs, qualify leads, and book appointments 24/7.",
    },
    {
      name: "WhatsApp Business Automation",
      detail:
        "Automated order confirmations, catalog replies, follow-up sequences, and instant support flows on WhatsApp.",
    },
    {
      name: "Customer Support Automation",
      detail:
        "Smart ticket routing and instant AI knowledge-base responses that cut response times from hours to seconds.",
    },
    {
      name: "End-to-End Workflow Automation",
      detail:
        "Connect your CRM, Google Sheets, Gmail, and social media tools so data moves automatically without manual entry.",
    },
  ];

  const deliverables = [
    "Custom AI Prompt & Knowledge Base Setup",
    "WhatsApp & Web Widget Integration",
    "CRM & Google Sheets Lead Sync",
    "30-Day Post-Launch Monitoring & Tuning",
  ];

  const idealFor = [
    "E-Commerce & Online Stores",
    "Clinics, Real Estate & Service Agencies",
    "Startups Scaling Customer Support",
    "SMEs Looking to Cut Operational Costs",
  ];

  const otherServices = [
    {
      brand: "ClickStudio",
      title: "Photography & Videography",
      path: "/services/clickstudio",
      icon: Camera,
      color: "text-pink-400",
      bg: "rgba(236, 72, 153, 0.14)",
      border: "rgba(244, 114, 182, 0.4)",
    },
    {
      brand: "WebCraft",
      title: "Website Development",
      path: "/services/webcraft",
      icon: Code2,
      color: "text-purple-400",
      bg: "rgba(168, 85, 247, 0.14)",
      border: "rgba(192, 132, 252, 0.4)",
    },
    {
      brand: "PrintLab",
      title: "3D Printing Services",
      path: "/services/printlab",
      icon: Box,
      color: "text-cyan-400",
      bg: "rgba(34, 211, 238, 0.14)",
      border: "rgba(103, 232, 249, 0.4)",
    },
    {
      brand: "GameZone",
      title: "Gaming Services",
      path: "/services/gamezone",
      icon: Gamepad2,
      color: "text-indigo-400",
      bg: "rgba(99, 102, 241, 0.14)",
      border: "rgba(129, 140, 248, 0.4)",
    },
  ];

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-blue-500/30 selection:text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-cyan-600/20 blur-[150px]" />
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "85px 85px",
          }}
        />
      </div>

      {/* HERO */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "44px",
            paddingBottom: "64px",
          }}
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border"
                  style={{
                    backgroundColor: "rgba(59, 130, 246, 0.14)",
                    borderColor: "rgba(96, 165, 250, 0.4)",
                  }}
                >
                  <Bot size={24} className="text-blue-400" />
                </div>

                <span
                  className="rounded-full border border-blue-400/35 bg-blue-500/10 text-xs font-bold uppercase tracking-widest text-blue-400"
                  style={{ padding: "6px 16px" }}
                >
                  PixelVerse · ChatFlow
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                AI Automation &amp;{" "}
                <span className="bg-gradient-to-r from-[#38bdf8] to-[#818cf8] bg-clip-text text-transparent">
                  Smart Chatbots
                </span>
              </h1>

              <p className="mt-4 text-base font-medium text-blue-400 sm:text-lg">
                Smarter workflows and 24/7 intelligent customer engagement.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                ChatFlow helps businesses in Lahore and across Pakistan automate
                repetitive tasks, capture leads automatically, and respond to
                customers instantly on WhatsApp, websites, and social channels
                using modern AI agents.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    padding: "13px 28px",
                    boxShadow: "0 0 28px rgba(59, 130, 246, 0.45)",
                  }}
                >
                  <span>Book ChatFlow Service</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-3xl border border-blue-400/25 bg-[#0b1126]/90 backdrop-blur-xl"
                style={{
                  padding: "30px",
                  boxShadow: "0 0 45px rgba(30, 41, 82, 0.45)",
                }}
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <PackageCheck size={22} className="text-blue-400" />
                  <h2 className="text-lg font-bold text-white">
                    What You Receive
                  </h2>
                </div>

                <ul className="mt-5 flex flex-col gap-3.5">
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-slate-200"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-blue-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Users size={15} className="text-blue-400" />
                    <span>Ideal For</span>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {idealFor.map((audience) => (
                      <span
                        key={audience}
                        className="rounded-full border border-white/10 bg-white/[0.04] text-xs text-slate-200"
                        style={{ padding: "6px 12px" }}
                      >
                        {audience}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "84px",
          }}
        >
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Key ChatFlow Capabilities
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((item, idx) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:border-blue-400/45"
                style={{ padding: "28px" }}
              >
                <span
                  className="inline-block rounded-lg border border-blue-400/30 bg-blue-500/10 text-xs font-bold text-blue-400"
                  style={{ padding: "4px 10px" }}
                >
                  0{idx + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">
                  {item.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          {/* OTHER DIVISIONS */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <h3 className="text-xl font-bold text-white">
              Explore Other PixelVerse Divisions
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <Link
                    key={other.brand}
                    to={other.path}
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1126]/85 transition-all hover:-translate-y-1 hover:border-blue-400/45"
                    style={{ padding: "18px 20px" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: other.bg,
                          borderColor: other.border,
                        }}
                      >
                        <OtherIcon size={20} className={other.color} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">
                          {other.brand}
                        </p>
                        <p className="text-xs text-slate-400">{other.title}</p>
                      </div>
                    </div>

                    <ArrowRight
                      size={16}
                      className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* CTA BANNER */}
          <div
            className="relative overflow-hidden rounded-2xl border border-blue-400/25 bg-gradient-to-r from-[#0d1533]/95 via-[#14143b]/95 to-[#0d1533]/95"
            style={{
              marginTop: "48px",
              padding: "30px 36px",
              boxShadow: "0 0 45px rgba(30, 41, 82, 0.5)",
            }}
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/15">
                  <Sparkles size={24} className="text-blue-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    Ready to automate with ChatFlow?
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Talk to our Lahore AI automation specialists today.
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 sm:text-sm"
                style={{
                  padding: "13px 26px",
                  boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)",
                }}
              >
                <span>Start a Project</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default ChatFlow;