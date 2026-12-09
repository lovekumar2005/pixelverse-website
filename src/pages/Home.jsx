import { Link } from "react-router-dom";
import {
  ArrowRight,
  Bot,
  Code2,
  Camera,
  Box,
  Sparkles,
  Rocket,
  Gem,
  Send,
  Zap,
  Users,
  CheckCircle2,
  Award,
  Layers,
  ShieldCheck,
  TrendingUp,
  Briefcase,
  Cpu,
} from "lucide-react";

import love from "../assets/images/love.png";
import aleema from "../assets/images/aleema.jpeg";
import raheela from "../assets/images/raheela.jpeg";
import asad from "../assets/images/asad.jpeg";
import harish from "../assets/images/harish.jpeg";

function Home() {
  const services = [
    {
      name: "AI Automation",
      tag: "ChatFlow",
      description:
        "Smarter AI agents, chatbots, and automated workflows engineered to scale your business 24/7.",
      icon: Bot,
      color: "text-sky-400",
      badgeBg: "rgba(56, 189, 248, 0.14)",
      badgeBorder: "rgba(56, 189, 248, 0.35)",
      topBorder: "from-sky-400 via-cyan-400 to-transparent",
      glowHover:
        "hover:shadow-[0_16px_42px_rgba(56,189,248,0.2)] hover:border-sky-400/50",
      waveStart: "#38bdf8",
      waveEnd: "#06b6d4",
    },
    {
      name: "Web Development",
      tag: "WebCraft",
      description:
        "High-speed, modern, and responsive web applications built with clean architecture and sleek UI.",
      icon: Code2,
      color: "text-purple-400",
      badgeBg: "rgba(168, 85, 247, 0.14)",
      badgeBorder: "rgba(192, 132, 252, 0.35)",
      topBorder: "from-purple-400 via-indigo-400 to-transparent",
      glowHover:
        "hover:shadow-[0_16px_42px_rgba(168,85,247,0.2)] hover:border-purple-400/50",
      waveStart: "#a855f7",
      waveEnd: "#6366f1",
    },
    {
      name: "Photography",
      tag: "ClickStudio",
      description:
        "Commercial shoots, brand visuals, and creative direction that capture moments and build trust.",
      icon: Camera,
      color: "text-pink-400",
      badgeBg: "rgba(236, 72, 153, 0.14)",
      badgeBorder: "rgba(244, 114, 182, 0.35)",
      topBorder: "from-pink-400 via-rose-400 to-transparent",
      glowHover:
        "hover:shadow-[0_16px_42px_rgba(236,72,153,0.2)] hover:border-pink-400/50",
      waveStart: "#ec4899",
      waveEnd: "#a855f7",
    },
    {
      name: "3D Printing",
      tag: "PrintLab & GameZone",
      description:
        "Precision 3D prototyping, custom merchandise, and interactive gaming experiences brought to life.",
      icon: Box,
      color: "text-cyan-300",
      badgeBg: "rgba(34, 211, 238, 0.14)",
      badgeBorder: "rgba(103, 232, 249, 0.35)",
      topBorder: "from-cyan-300 via-blue-400 to-transparent",
      glowHover:
        "hover:shadow-[0_16px_42px_rgba(34,211,238,0.2)] hover:border-cyan-400/50",
      waveStart: "#22d3ee",
      waveEnd: "#3b82f6",
    },
  ];

  const clientStats = [
    {
      value: "45+",
      label: "Clients Worked With",
      subtext: "Startups, SMEs & local brands",
      icon: Users,
      accent: "from-sky-400 to-blue-500",
      iconColor: "text-sky-400",
      iconBg: "rgba(56, 189, 248, 0.12)",
      borderColor: "rgba(56, 189, 248, 0.25)",
    },
    {
      value: "120+",
      label: "Projects Completed",
      subtext: "Web, AI, Studio & 3D builds",
      icon: CheckCircle2,
      accent: "from-purple-400 to-indigo-500",
      iconColor: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.12)",
      borderColor: "rgba(168, 85, 247, 0.25)",
    },
    {
      value: "98%",
      label: "Client Satisfaction",
      subtext: "Long-term repeat partnerships",
      icon: Award,
      accent: "from-pink-400 to-purple-500",
      iconColor: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.12)",
      borderColor: "rgba(236, 72, 153, 0.25)",
    },
    {
      value: "05",
      label: "Specialized Divisions",
      subtext: "End-to-end digital ecosystem",
      icon: Layers,
      accent: "from-cyan-300 to-sky-500",
      iconColor: "text-cyan-300",
      iconBg: "rgba(34, 211, 238, 0.12)",
      borderColor: "rgba(34, 211, 238, 0.25)",
    },
  ];

  const partners = [
    {
      id: 1,
      name: "Love Kumar",
      role: "Managing Partner / CEO",
      departments: "ChatFlow (AI Automation) & WebCraft (Website Development)",
      initials: "LK",
      badge: "CEO & Founder",
      gradient: "from-sky-500 via-blue-600 to-indigo-700",
      ringColor: "rgba(56, 189, 248, 0.55)",
      roleColor: "text-sky-300",
      icon: Sparkles,
      imageUrl: love,
    },
    {
      id: 2,
      name: "Harish",
      role: "Marketing & Business Development Partner",
      departments: "Marketing, sales, promotions, and business development",
      initials: "HA",
      badge: "Growth & Sales",
      gradient: "from-purple-500 via-violet-600 to-indigo-700",
      ringColor: "rgba(192, 132, 252, 0.55)",
      roleColor: "text-purple-300",
      icon: TrendingUp,
      imageUrl: harish,
    },
    {
      id: 3,
      name: "Raheela Bashir",
      role: "Finance & Accounts Partner",
      departments:
        "Financial planning, budgeting, accounting, and financial records",
      initials: "RB",
      badge: "Finance Lead",
      gradient: "from-emerald-500 via-teal-600 to-cyan-700",
      ringColor: "rgba(52, 211, 153, 0.55)",
      roleColor: "text-emerald-300",
      icon: ShieldCheck,
      imageUrl: raheela,
    },
    {
      id: 4,
      name: "Aleema Baig",
      role: "Operations Partner",
      departments:
        "Daily operations, administration, coordination, and documentation",
      initials: "AB",
      badge: "Operations",
      gradient: "from-pink-500 via-rose-600 to-purple-700",
      ringColor: "rgba(244, 114, 182, 0.55)",
      roleColor: "text-pink-300",
      icon: Briefcase,
      imageUrl: aleema,
    },
    {
      id: 5,
      name: "Asad Shoukat",
      role: "Technical Partner",
      departments: "Technical operations, ClickStudio, PrintLab, and GameZone",
      initials: "AS",
      badge: "Tech & Labs",
      gradient: "from-cyan-500 via-blue-600 to-purple-700",
      ringColor: "rgba(34, 211, 238, 0.55)",
      roleColor: "text-cyan-300",
      icon: Cpu,
      imageUrl: asad,
    },
  ];

  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/25 blur-[150px]" />
        <div className="absolute right-[8%] top-[10%] h-[420px] w-[420px] rounded-full bg-purple-600/25 blur-[130px]" />
        <div className="absolute bottom-[15%] left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[160px]" />

        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "85px 85px",
          }}
        />
      </div>

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "48px",
            paddingBottom: "84px",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* LEFT COLUMN (6 cols) */}
            <div className="flex flex-col items-start text-left lg:col-span-6">
              {/* Top Pill Badge */}
              <div
                className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-[#0d142d]/90 backdrop-blur-md"
                style={{
                  marginBottom: "28px",
                  padding: "8px 18px",
                  boxShadow: "0 0 24px rgba(59, 130, 246, 0.18)",
                }}
              >
                <Zap
                  size={15}
                  className="shrink-0 fill-yellow-400 text-yellow-400"
                />
                <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                  Technology · Creativity · Innovation
                </span>
              </div>

              {/* Hero Heading */}
              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[62px]">
                Build Your
                <span className="mt-1 block bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                  Digital Future
                </span>
                <span className="mt-1 block">
                  With PixelVerse
                  <span className="text-purple-500">.</span>
                </span>
              </h1>

              {/* Subtitle */}
              <p
                className="max-w-[540px] text-sm leading-7 text-slate-300 sm:text-base sm:leading-7"
                style={{ marginTop: "22px" }}
              >
                We bring technology and creativity together to help businesses
                grow. From intelligent AI automation and modern websites to
                photography, 3D printing, and gaming — we turn ideas into
                meaningful digital experiences.
              </p>

              {/* CTA Buttons */}
              <div
                className="flex flex-wrap items-center gap-4"
                style={{ marginTop: "32px" }}
              >
                <Link
                  to="/services"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    padding: "13px 28px",
                    boxShadow: "0 0 28px rgba(99, 102, 241, 0.45)",
                  }}
                >
                  <span>Explore Our Services</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/25 bg-white/[0.04] text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-purple-400/70 hover:bg-white/[0.09]"
                  style={{ padding: "13px 28px" }}
                >
                  <span>Let&apos;s Talk</span>
                  <Send
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              {/* Bottom Highlights / Metrics */}
              <div
                className="flex w-full max-w-[500px] flex-wrap items-center justify-between gap-4 border-t border-white/10"
                style={{ marginTop: "42px", paddingTop: "26px" }}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400">
                    <Rocket size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">100%</p>
                    <p className="text-xs text-slate-400">Client Satisfaction</p>
                  </div>
                </div>

                <div className="hidden h-8 w-px bg-white/15 sm:block" />

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-purple-400/20 bg-purple-500/10 text-purple-400">
                    <Gem size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Creative</p>
                    <p className="text-xs text-slate-400">Solutions</p>
                  </div>
                </div>

                <div className="hidden h-8 w-px bg-white/15 sm:block" />

                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-yellow-400/20 bg-yellow-500/10 text-yellow-400">
                    <Zap size={20} className="fill-yellow-400/20" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">Fast</p>
                    <p className="text-xs text-slate-400">Delivery</p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - 3D WORKSPACE SCENE (6 cols) */}
            <div
              className="relative flex w-full items-center justify-center lg:col-span-6 lg:justify-end"
              style={{ marginLeft: "auto" }}
            >
              <div className="relative aspect-[1.22/1] w-full max-w-[600px]">
                <div className="absolute left-1/2 top-1/2 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/45 via-indigo-500/35 to-purple-600/45 blur-[65px]" />

                <svg
                  viewBox="0 0 640 520"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <defs>
                    <linearGradient
                      id="deskSurface"
                      x1="320"
                      y1="330"
                      x2="320"
                      y2="520"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.45" />
                      <stop offset="45%" stopColor="#090f26" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#050816" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="neonRim"
                      x1="40"
                      y1="360"
                      x2="640"
                      y2="360"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                      <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.95" />
                      <stop offset="75%" stopColor="#a855f7" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="orbitRibbon"
                      x1="160"
                      y1="90"
                      x2="620"
                      y2="270"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
                      <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#c084fc" stopOpacity="0.1" />
                    </linearGradient>
                  </defs>

                  <path
                    d="M 20 385 Q 340 315 640 385 L 640 520 L 20 520 Z"
                    fill="url(#deskSurface)"
                  />
                  <path
                    d="M 20 385 Q 340 315 640 385"
                    stroke="url(#neonRim)"
                    strokeWidth="3"
                  />
                  <path
                    d="M 200 220 C 330 75, 560 85, 625 235"
                    stroke="url(#orbitRibbon)"
                    strokeWidth="2.5"
                  />
                </svg>

                {/* Floating Tile 1: </> Code */}
                <div className="absolute left-[14%] top-[7%] z-20 flex h-14 w-14 -rotate-6 items-center justify-center rounded-2xl border border-purple-400/50 bg-gradient-to-br from-[#4c3585]/90 to-[#1e1b4b]/95 shadow-[0_12px_30px_rgba(139,92,246,0.45)] backdrop-blur-md sm:h-16 sm:w-16">
                  <span className="font-mono text-lg font-bold text-purple-100 sm:text-xl">
                    &lt;/&gt;
                  </span>
                </div>

                {/* Floating Tile 2: Ps */}
                <div className="absolute right-[11%] top-[5%] z-20 flex h-14 w-14 rotate-6 items-center justify-center rounded-2xl border border-sky-400/50 bg-gradient-to-br from-[#1e3a8a]/90 to-[#0f172a]/95 shadow-[0_12px_30px_rgba(56,189,248,0.45)] backdrop-blur-md sm:h-16 sm:w-16">
                  <span className="text-lg font-extrabold tracking-tight text-sky-300 sm:text-xl">
                    Ps
                  </span>
                </div>

                {/* Floating Tile 3: Canva */}
                <div className="absolute right-0 top-[25%] z-20 flex h-14 w-14 rotate-12 items-center justify-center rounded-2xl border border-cyan-400/50 bg-gradient-to-br from-[#0284c7]/90 to-[#1e3a8a]/95 shadow-[0_12px_30px_rgba(6,182,212,0.45)] backdrop-blur-md sm:h-16 sm:w-16">
                  <span className="font-serif text-xs font-bold italic text-white sm:text-sm">
                    Canva
                  </span>
                </div>

                {/* Floating Tile 4: 3D Cube */}
                <div className="absolute right-[5%] top-[46%] z-20 flex h-12 w-12 -rotate-6 items-center justify-center rounded-2xl border border-indigo-400/40 bg-[#131d42]/90 shadow-[0_10px_25px_rgba(99,102,241,0.4)] backdrop-blur-md sm:h-14 sm:w-14">
                  <Box size={24} className="text-sky-300" />
                </div>

                {/* Desk Item Left: Potted Plant */}
                <div className="absolute bottom-[31%] left-[7%] z-20 w-16 sm:w-20">
                  <svg
                    viewBox="0 0 100 120"
                    className="w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)]"
                  >
                    <defs>
                      <linearGradient id="potGrad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#94a3b8" />
                        <stop offset="40%" stopColor="#e2e8f0" />
                        <stop offset="100%" stopColor="#475569" />
                      </linearGradient>
                      <linearGradient id="leafGrad" x1="0" y1="1" x2="0" y2="0">
                        <stop offset="0%" stopColor="#065f46" />
                        <stop offset="100%" stopColor="#34d399" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M50 65 C30 55, 18 35, 28 20 C40 30, 46 48, 50 65 Z"
                      fill="url(#leafGrad)"
                    />
                    <path
                      d="M50 65 C40 42, 42 18, 52 8 C60 22, 58 45, 50 65 Z"
                      fill="#10b981"
                    />
                    <path
                      d="M50 65 C62 42, 76 24, 82 16 C82 34, 68 52, 50 65 Z"
                      fill="url(#leafGrad)"
                    />
                    <path
                      d="M48 65 C28 62, 12 52, 10 42 C24 44, 38 54, 48 65 Z"
                      fill="#059669"
                    />
                    <path
                      d="M52 65 C70 60, 86 50, 90 38 C76 42, 62 52, 52 65 Z"
                      fill="#059669"
                    />
                    <path
                      d="M26 64 L74 64 L68 110 C67 114, 33 114, 32 110 Z"
                      fill="url(#potGrad)"
                    />
                    <ellipse cx="50" cy="64" rx="24" ry="4" fill="#1e293b" />
                  </svg>
                </div>

                {/* Centerpiece: Sleek 3D Laptop */}
                <div className="absolute left-[52%] top-[21%] z-10 w-[56%] -translate-x-1/2">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl border-[4px] border-slate-700/90 bg-gradient-to-br from-[#0d193d] via-[#081029] to-[#1d1347] shadow-[0_0_55px_rgba(56,189,248,0.3)]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.35),transparent_68%)]" />
                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-purple-500/35 blur-2xl" />
                    <div className="absolute -bottom-8 -left-8 h-28 w-28 rounded-full bg-blue-500/35 blur-2xl" />

                    <div className="relative flex h-full w-full items-center justify-center">
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#2563eb] via-[#38bdf8] to-[#818cf8] shadow-[0_0_35px_rgba(56,189,248,0.85)] sm:h-20 sm:w-20">
                        <span className="absolute -right-1 top-1 h-3.5 w-3.5 rounded-full bg-purple-400 ring-2 ring-[#081029]" />
                        <span className="text-3xl font-black text-white sm:text-4xl">
                          P
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Perspective Keyboard Deck */}
                  <div
                    className="relative mx-[-10%] h-7 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-950 shadow-[0_22px_35px_rgba(0,0,0,0.9)]"
                    style={{
                      clipPath: "polygon(8% 0%, 92% 0%, 100% 100%, 0% 100%)",
                    }}
                  >
                    <div className="mx-auto mt-1 h-3 w-[76%] rounded-sm border border-white/5 bg-slate-950/70" />
                    <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gradient-to-r from-slate-600 via-sky-300/60 to-slate-600" />
                  </div>
                </div>

                {/* Desk Item Right: Branded PixelVerse Mug */}
                <div className="absolute bottom-[25%] right-[11%] z-30 flex items-center">
                  <div className="relative flex h-16 w-14 flex-col items-center justify-center rounded-b-xl rounded-t-sm border-t border-purple-300/40 bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#020617] shadow-[0_16px_28px_rgba(0,0,0,0.85)] sm:h-20 sm:w-16">
                    <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 to-purple-600 text-xs font-black text-white shadow">
                      P
                    </div>
                    <span className="mt-1 text-[8px] font-bold tracking-tight text-slate-200 sm:text-[9px]">
                      Pixel<span className="text-blue-400">Verse</span>
                    </span>
                  </div>
                  <div className="-ml-1 h-10 w-3.5 rounded-r-full border-y-[3px] border-r-[3px] border-slate-500/80" />
                </div>

                {/* Desk Item Foreground: Graphic Tablet & Stylus */}
                <div className="absolute bottom-[9%] left-[25%] z-20 flex items-center gap-3">
                  <div
                    className="h-12 w-40 border border-blue-400/25 bg-gradient-to-br from-[#1e293b] via-[#0f172a] to-[#060b19] shadow-[0_18px_32px_rgba(0,0,0,0.9)] sm:h-14 sm:w-48"
                    style={{
                      clipPath: "polygon(10% 0%, 100% 0%, 90% 100%, 0% 100%)",
                      borderRadius: "8px",
                    }}
                  >
                    <div className="ml-5 mt-2 h-1.5 w-1.5 rounded-full bg-sky-400/70" />
                  </div>
                  <div className="h-1.5 w-16 -rotate-12 rounded-full bg-gradient-to-r from-slate-300 via-slate-500 to-slate-800 shadow-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= ENHANCED SERVICES SECTION ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "24px",
            paddingBottom: "88px",
          }}
        >
          {/* Section Header */}
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "52px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-sky-400/80" />
              <span
                className="rounded-full border border-sky-400/40 bg-[#0e1938] text-xs font-semibold uppercase tracking-wider text-sky-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 24px rgba(56,189,248,0.28)",
                }}
              >
                Our Services
              </span>
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-purple-400/80" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[46px]">
              What We Bring{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                to Life
              </span>
            </h2>

            <p
              className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base"
              style={{ marginTop: "12px" }}
            >
              High-impact digital engineering, intelligent automation, and
              creative production tailored for modern brands.
            </p>
          </div>

          {/* 4 Service Cards Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, idx) => {
              const Icon = service.icon;
              const gradId = `service-wave-${idx}`;

              return (
                <div
                  key={service.name}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_10px_30px_rgba(0,0,0,0.55)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 ${service.glowHover}`}
                  style={{ padding: "32px" }}
                >
                  {/* Top Glowing Edge Accent */}
                  <div
                    className={`absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r ${service.topBorder} opacity-85 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  {/* Subtle Radial Glow Behind Icon */}
                  <div
                    className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                    style={{ backgroundColor: service.waveStart }}
                  />

                  {/* Luminous Bottom Wave SVG */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-80 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <defs>
                      <linearGradient
                        id={gradId}
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="0%"
                      >
                        <stop
                          offset="0%"
                          stopColor={service.waveStart}
                          stopOpacity="0.22"
                        />
                        <stop
                          offset="50%"
                          stopColor={service.waveEnd}
                          stopOpacity="0.65"
                        />
                        <stop
                          offset="100%"
                          stopColor={service.waveStart}
                          stopOpacity="0.25"
                        />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,65 C85,28 195,88 300,32 L300,95 L0,95 Z"
                      fill={`url(#${gradId})`}
                    />
                    <path
                      d="M0,65 C85,28 195,88 300,32"
                      fill="none"
                      stroke={service.waveEnd}
                      strokeWidth="2"
                      strokeOpacity="0.85"
                    />
                  </svg>

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div
                      className="flex items-center justify-between gap-3"
                      style={{ marginBottom: "22px" }}
                    >
                      <div
                        className="flex shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110"
                        style={{
                          width: "52px",
                          height: "52px",
                          backgroundColor: service.badgeBg,
                          borderColor: service.badgeBorder,
                        }}
                      >
                        <Icon
                          size={25}
                          className={service.color}
                          strokeWidth={2}
                        />
                      </div>

                      <span
                        className="rounded-full border border-white/15 bg-white/[0.06] text-[11px] font-semibold tracking-wide text-slate-200"
                        style={{ padding: "5px 12px" }}
                      >
                        {service.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold tracking-tight text-white">
                      {service.name}
                    </h3>

                    <p
                      className="text-sm leading-relaxed text-slate-200/90"
                      style={{ marginTop: "10px" }}
                    >
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom Link & Circular Action Button */}
                  <div
                    className="relative z-10 flex items-center justify-between border-t border-white/10"
                    style={{ marginTop: "32px", paddingTop: "18px" }}
                  >
                    <Link
                      to="/services"
                      className={`inline-flex items-center gap-1.5 text-sm font-bold ${service.color} transition-all`}
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </Link>

                    <Link
                      to="/services"
                      aria-label={`Explore ${service.name}`}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/20"
                    >
                      <ArrowRight size={15} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-indigo-400/35 bg-gradient-to-r from-[#10193d] via-[#1a184a] to-[#10193d]"
            style={{
              marginTop: "42px",
              padding: "32px 40px",
              boxShadow: "0 14px 50px rgba(30, 41, 92, 0.65)",
            }}
          >
            <div className="pointer-events-none absolute -left-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-purple-500/30 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-sky-500/25 blur-3xl" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div
                  className="flex shrink-0 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/20 shadow-[0_0_25px_rgba(168,85,247,0.4)]"
                  style={{ width: "52px", height: "52px" }}
                >
                  <Sparkles size={25} className="text-purple-200" />
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-white sm:text-2xl">
                    Have an idea in mind?
                  </h3>
                  <p
                    className="text-sm text-slate-200"
                    style={{ marginTop: "4px" }}
                  >
                    Let&apos;s turn your vision into reality with our expert
                    team.
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                style={{
                  padding: "14px 30px",
                  boxShadow: "0 0 28px rgba(99, 102, 241, 0.55)",
                }}
              >
                <span>Start a Project</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CLIENT IMPACT & MILESTONES SECTION ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "16px",
            paddingBottom: "96px",
          }}
        >
          {/* Section Header */}
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "48px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-purple-400/70" />
              <span
                className="rounded-full border border-purple-400/35 bg-[#121638] text-xs font-semibold uppercase tracking-wider text-purple-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 20px rgba(168,85,247,0.22)",
                }}
              >
                Trusted Track Record
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-sky-400/70" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Delivering Results{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Across Industries
              </span>
            </h2>
          </div>

          {/* 4 Impact Boxes with Generous Padding */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {clientStats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="group relative overflow-hidden rounded-2xl border bg-gradient-to-b from-[#101835]/95 to-[#090e22]/95 shadow-[0_10px_28px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#131d40]"
                  style={{
                    padding: "32px",
                    borderColor: stat.borderColor,
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p
                        className={`bg-gradient-to-r ${stat.accent} bg-clip-text text-4xl font-black leading-none tracking-tight text-transparent sm:text-5xl`}
                      >
                        {stat.value}
                      </p>
                      <h3
                        className="text-base font-bold text-white sm:text-lg"
                        style={{ marginTop: "16px" }}
                      >
                        {stat.label}
                      </h3>
                      <p
                        className="text-xs leading-relaxed text-slate-300 sm:text-sm"
                        style={{ marginTop: "6px" }}
                      >
                        {stat.subtext}
                      </p>
                    </div>

                    <div
                      className="flex shrink-0 items-center justify-center rounded-xl border border-white/10"
                      style={{
                        width: "48px",
                        height: "48px",
                        backgroundColor: stat.iconBg,
                      }}
                    >
                      <StatIcon size={22} className={stat.iconColor} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FOUNDING PARTNERS SECTION (5 BOXES) ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "16px",
            paddingBottom: "120px",
          }}
        >
          {/* Section Header */}
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "56px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-14 bg-gradient-to-r from-transparent to-sky-400/80" />
              <span
                className="rounded-full border border-sky-400/35 bg-[#0e1938] text-xs font-semibold uppercase tracking-wider text-sky-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 22px rgba(56,189,248,0.22)",
                }}
              >
                Leadership Team
              </span>
              <span className="h-px w-14 bg-gradient-to-l from-transparent to-purple-400/80" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Founding Partners
              </span>
            </h2>

            <p
              className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
              style={{ marginTop: "14px" }}
            >
              Driven by five dedicated partners leading technology, growth,
              finance, operations, and creative innovation at PixelVerse.
            </p>
          </div>

          {/* 5 Partner Cards Grid with Spacious Internal & External Spacing */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {partners.map((partner) => {
              const RoleIcon = partner.icon;

              return (
                <div
                  key={partner.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#111936]/95 to-[#090e22]/95 shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/50 hover:shadow-[0_18px_44px_rgba(99,102,241,0.25)]"
                  style={{ padding: "28px 24px" }}
                >
                  <div>
                    {/* Top Role Tag & Icon */}
                    <div
                      className="flex items-center justify-between gap-2"
                      style={{ marginBottom: "24px" }}
                    >
                      <span
                        className="rounded-full border border-white/15 bg-white/[0.06] text-[11px] font-semibold tracking-wide text-slate-200"
                        style={{ padding: "5px 12px" }}
                      >
                        {partner.badge}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <RoleIcon size={15} className={partner.roleColor} />
                      </div>
                    </div>

                    {/* Partner Picture / Styled Avatar Frame */}
                    <div
                      className="flex justify-center"
                      style={{ marginBottom: "22px" }}
                    >
                      <div
                        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br ${partner.gradient} shadow-lg transition-transform duration-300 group-hover:scale-105`}
                        style={{
                          width: "96px",
                          height: "96px",
                          padding: "3px",
                          borderColor: partner.ringColor,
                        }}
                      >
                        {partner.imageUrl ? (
                          <img
                            src={partner.imageUrl}
                            alt={partner.name}
                            className="h-full w-full rounded-[13px] object-cover"
                          />
                        ) : (
                          <div className="flex h-full w-full flex-col items-center justify-center rounded-[13px] bg-[#0b122b]/35 backdrop-blur-sm">
                            <span className="text-2xl font-black tracking-wider text-white">
                              {partner.initials}
                            </span>
                            <span
                              className="text-[9px] font-semibold uppercase tracking-widest text-white/80"
                              style={{ marginTop: "3px" }}
                            >
                              Partner #{partner.id}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Name & Designation */}
                    <div className="text-center">
                      <h3 className="text-lg font-extrabold tracking-tight text-white">
                        {partner.name}
                      </h3>
                      <p
                        className={`text-xs font-semibold leading-snug ${partner.roleColor}`}
                        style={{ marginTop: "6px" }}
                      >
                        {partner.role}
                      </p>
                    </div>
                  </div>

                  {/* Departmental Responsibilities Box */}
                  <div
                    className="rounded-xl border border-white/10 bg-white/[0.04] text-center"
                    style={{ marginTop: "24px", padding: "16px 14px" }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Responsibilities
                    </p>
                    <p
                      className="text-xs leading-relaxed text-slate-200"
                      style={{ marginTop: "6px" }}
                    >
                      {partner.departments}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
