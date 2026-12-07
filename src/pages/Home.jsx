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
} from "lucide-react";

function Home() {
  const services = [
    {
      name: "AI Automation",
      description: "Smarter workflows for your business.",
      icon: Bot,
      color: "text-blue-400",
      iconBg: "rgba(59, 130, 246, 0.14)",
      iconBorder: "rgba(96, 165, 250, 0.4)",
      waveStart: "#3b82f6",
      waveEnd: "#06b6d4",
    },
    {
      name: "Web Development",
      description: "Modern and responsive web solutions.",
      icon: Code2,
      color: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.14)",
      iconBorder: "rgba(192, 132, 252, 0.4)",
      waveStart: "#8b5cf6",
      waveEnd: "#3b82f6",
    },
    {
      name: "Photography",
      description: "Capture moments, create memories.",
      icon: Camera,
      color: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.14)",
      iconBorder: "rgba(244, 114, 182, 0.4)",
      waveStart: "#ec4899",
      waveEnd: "#8b5cf6",
    },
    {
      name: "3D Printing",
      description: "Turn ideas into reality.",
      icon: Box,
      color: "text-cyan-400",
      iconBg: "rgba(34, 211, 238, 0.14)",
      iconBorder: "rgba(103, 232, 249, 0.4)",
      waveStart: "#06b6d4",
      waveEnd: "#3b82f6",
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
        <div className="absolute bottom-[5%] left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/15 blur-[150px]" />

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
                className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-[#0d142d]/90 backdrop-blur-md"
                style={{
                  padding: "8px 18px",
                  boxShadow: "0 0 24px rgba(59, 130, 246, 0.18)",
                }}
              >
                <Zap size={15} className="shrink-0 fill-yellow-400 text-yellow-400" />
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

            {/* RIGHT COLUMN - 3D WORKSPACE SCENE (6 cols, flush to right container edge) */}
            <div
              className="relative flex w-full items-center justify-center lg:col-span-6 lg:justify-end"
              style={{ marginLeft: "auto" }}
            >
              <div className="relative aspect-[1.22/1] w-full max-w-[600px]">
                
                {/* Vibrant Backdrop Aura */}
                <div className="absolute left-1/2 top-1/2 h-[72%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-blue-600/45 via-indigo-500/35 to-purple-600/45 blur-[65px]" />

                {/* SVG 3D Desk Horizon & Energy Swirls */}
                <svg
                  viewBox="0 0 640 520"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  fill="none"
                >
                  <defs>
                    <linearGradient id="deskSurface" x1="320" y1="330" x2="320" y2="520" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1e3a8a" stopOpacity="0.45" />
                      <stop offset="45%" stopColor="#090f26" stopOpacity="0.9" />
                      <stop offset="100%" stopColor="#050816" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="neonRim" x1="40" y1="360" x2="640" y2="360" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                      <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.95" />
                      <stop offset="75%" stopColor="#a855f7" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="orbitRibbon" x1="160" y1="90" x2="620" y2="270" gradientUnits="userSpaceOnUse">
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

                {/* Floating Tile 3: Canva (aligned to right edge) */}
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
                  <svg viewBox="0 0 100 120" className="w-full drop-shadow-[0_14px_18px_rgba(0,0,0,0.75)]">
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
                    <path d="M50 65 C30 55, 18 35, 28 20 C40 30, 46 48, 50 65 Z" fill="url(#leafGrad)" />
                    <path d="M50 65 C40 42, 42 18, 52 8 C60 22, 58 45, 50 65 Z" fill="#10b981" />
                    <path d="M50 65 C62 42, 76 24, 82 16 C82 34, 68 52, 50 65 Z" fill="url(#leafGrad)" />
                    <path d="M48 65 C28 62, 12 52, 10 42 C24 44, 38 54, 48 65 Z" fill="#059669" />
                    <path d="M52 65 C70 60, 86 50, 90 38 C76 42, 62 52, 52 65 Z" fill="#059669" />
                    <path d="M26 64 L74 64 L68 110 C67 114, 33 114, 32 110 Z" fill="url(#potGrad)" />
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

      {/* ================= SERVICES SECTION ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "16px",
            paddingBottom: "96px",
          }}
        >
          {/* Section Header */}
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/70" />
              <span
                className="rounded-full border border-blue-400/35 bg-[#0d1530]/90 text-xs font-medium tracking-wide text-blue-200"
                style={{
                  padding: "6px 18px",
                  boxShadow: "0 0 20px rgba(59,130,246,0.25)",
                }}
              >
                Our Services
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/70" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[44px]">
              What We Bring{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                to Life
              </span>
            </h2>

            <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
              Explore our creative capabilities
            </p>
          </div>

          {/* 4 Service Cards Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, idx) => {
              const Icon = service.icon;
              const gradId = `service-wave-${idx}`;

              return (
                <div
                  key={service.name}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/50"
                  style={{ padding: "28px" }}
                >
                  {/* Luminous Bottom Wave SVG */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                          offset="0%"
                          stopColor={service.waveStart}
                          stopOpacity="0.18"
                        />
                        <stop
                          offset="50%"
                          stopColor={service.waveEnd}
                          stopOpacity="0.6"
                        />
                        <stop
                          offset="100%"
                          stopColor={service.waveStart}
                          stopOpacity="0.22"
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
                      strokeWidth="1.75"
                      strokeOpacity="0.7"
                    />
                  </svg>

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: service.iconBg,
                        borderColor: service.iconBorder,
                      }}
                    >
                      <Icon size={24} className={service.color} strokeWidth={1.8} />
                    </div>

                    <h3 className="text-lg font-bold text-white">
                      {service.name}
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-slate-300/85 sm:text-sm">
                      {service.description}
                    </p>
                  </div>

                  {/* Bottom Link & Circular Action Button */}
                  <div
                    className="relative z-10 flex items-center justify-between"
                    style={{ marginTop: "36px" }}
                  >
                    <Link
                      to="/services"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${service.color}`}
                    >
                      <span>Learn More</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>

                    <Link
                      to="/services"
                      aria-label={`Explore ${service.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-slate-300 transition-all duration-300 group-hover:border-white/35 group-hover:bg-white/10 group-hover:text-white"
                    >
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-r from-[#0d1533]/95 via-[#14143b]/95 to-[#0d1533]/95"
            style={{
              marginTop: "36px",
              padding: "28px 36px",
              boxShadow: "0 0 45px rgba(30, 41, 82, 0.5)",
            }}
          >
            <div className="pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-purple-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
                  <Sparkles size={24} className="text-purple-300" />
                </div>

                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    Have an idea in mind?
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Let&apos;s turn your vision into reality.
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

export default Home;