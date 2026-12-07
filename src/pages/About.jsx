import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Target,
  Compass,
  Building2,
  ShieldCheck,
  MapPin,
  Users,
  Bot,
  Camera,
  Code2,
  Box,
  Gamepad2,
  Briefcase,
  Cpu,
  Megaphone,
  Settings,
  Scale,
  GraduationCap,
  Store,
  Rocket,
  ShoppingBag,
  Video,
  CheckCircle2,
  Globe,
} from "lucide-react";

function About() {
  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  const departments = [
    {
      code: "ChatFlow",
      title: "AI Automation & Chatbots",
      description:
        "AI-powered chatbots, WhatsApp automation, customer support automation, and intelligent business workflow automation.",
      icon: Bot,
      color: "text-blue-400",
      iconBg: "rgba(59, 130, 246, 0.14)",
      iconBorder: "rgba(96, 165, 250, 0.4)",
      waveStart: "#3b82f6",
      waveEnd: "#06b6d4",
    },
    {
      code: "ClickStudio",
      title: "Photography & Videography",
      description:
        "Professional photography, e-commerce product shoots, video recording, post-production editing, and brand promo videos.",
      icon: Camera,
      color: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.14)",
      iconBorder: "rgba(244, 114, 182, 0.4)",
      waveStart: "#ec4899",
      waveEnd: "#8b5cf6",
    },
    {
      code: "WebCraft",
      title: "Website Development",
      description:
        "Custom business websites, full-featured e-commerce stores, modern UI/UX design, front-end engineering, and maintenance.",
      icon: Code2,
      color: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.14)",
      iconBorder: "rgba(192, 132, 252, 0.4)",
      waveStart: "#8b5cf6",
      waveEnd: "#3b82f6",
    },
    {
      code: "PrintLab",
      title: "3D Printing Services",
      description:
        "High-precision 3D model printing, customized physical products, and rapid engineering prototypes for students and startups.",
      icon: Box,
      color: "text-cyan-400",
      iconBg: "rgba(34, 211, 238, 0.14)",
      iconBorder: "rgba(103, 232, 249, 0.4)",
      waveStart: "#06b6d4",
      waveEnd: "#3b82f6",
    },
    {
      code: "GameZone",
      title: "Gaming Services",
      description:
        "Next-gen gaming facilities, competitive community events, custom gaming setups, and interactive experiences for enthusiasts.",
      icon: Gamepad2,
      color: "text-indigo-400",
      iconBg: "rgba(99, 102, 241, 0.14)",
      iconBorder: "rgba(129, 140, 248, 0.4)",
      waveStart: "#6366f1",
      waveEnd: "#a855f7",
    },
  ];

  const leadership = [
    {
      role: "Chief Executive Officer (CEO)",
      tag: "Executive Leadership",
      responsibility:
        "Overall business management, strategic direction, partnerships, and executive decision-making.",
      icon: Briefcase,
      color: "text-blue-400",
      badgeBg: "rgba(59, 130, 246, 0.14)",
      badgeBorder: "rgba(96, 165, 250, 0.35)",
    },
    {
      role: "Chief Technology Officer (CTO)",
      tag: "Technology & Engineering",
      responsibility:
        "Leading AI automation architecture (ChatFlow), software infrastructure, and modern web engineering (WebCraft).",
      icon: Cpu,
      color: "text-purple-400",
      badgeBg: "rgba(168, 85, 247, 0.14)",
      badgeBorder: "rgba(192, 132, 252, 0.35)",
    },
    {
      role: "Marketing Manager",
      tag: "Growth & Brand",
      responsibility:
        "Brand positioning, digital campaigns, university partnerships, promotional media, and customer relationships.",
      icon: Megaphone,
      color: "text-pink-400",
      badgeBg: "rgba(236, 72, 153, 0.14)",
      badgeBorder: "rgba(244, 114, 182, 0.35)",
    },
    {
      role: "Operations Manager",
      tag: "Studio & Lab Operations",
      responsibility:
        "Managing daily hub workflows across ClickStudio photography, PrintLab 3D fabrication, and GameZone facilities.",
      icon: Settings,
      color: "text-cyan-400",
      badgeBg: "rgba(34, 211, 238, 0.14)",
      badgeBorder: "rgba(103, 232, 249, 0.35)",
    },
    {
      role: "CFO & Legal Manager",
      tag: "Finance & Corporate Compliance",
      responsibility:
        "Capital allocation, budgeting, accounting, SECP corporate governance under the Companies Act 2017, and FBR tax compliance.",
      icon: Scale,
      color: "text-emerald-400",
      badgeBg: "rgba(16, 185, 129, 0.14)",
      badgeBorder: "rgba(52, 211, 153, 0.35)",
    },
  ];

  const targetAudience = [
    { label: "Students & University Communities", icon: GraduationCap },
    { label: "Small & Medium-Sized Businesses (SMEs)", icon: Store },
    { label: "Startups & Entrepreneurs", icon: Rocket },
    { label: "Online Businesses & E-Commerce Stores", icon: ShoppingBag },
    { label: "Content Creators & Brands", icon: Video },
    { label: "Gaming Enthusiasts & 3D Makers", icon: Gamepad2 },
  ];

  const futureRoadmap = [
    "Expanding PixelVerse hubs from Lahore to major cities across Pakistan",
    "Building official innovation & prototyping partnerships with universities",
    "Launching advanced enterprise AI automation & custom SaaS tools",
    "Scaling industrial-grade 3D printing and custom product fabrication",
    "Developing original gaming experiences and competitive e-sports events",
  ];

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-10 h-[580px] w-[580px] rounded-full bg-indigo-600/25 blur-[150px]" />
        <div className="absolute left-1/2 top-[42%] h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[150px]" />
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

      {/* ================= 1. HERO / COMPANY STORY ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "56px",
            paddingBottom: "72px",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Story Column */}
            <div className="flex flex-col items-start text-left lg:col-span-7">
              <div
                className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-[#0d142d]/90 backdrop-blur-md"
                style={{
                  padding: "8px 18px",
                  boxShadow: "0 0 24px rgba(59, 130, 246, 0.18)",
                }}
              >
                <Building2 size={15} className="text-blue-400" />
                <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                  About PixelVerse · Lahore, Pakistan
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Technology &amp; Creative
                <span className="mt-1 block bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                  Innovation Under One Roof
                </span>
              </h1>

              <p
                className="max-w-[640px] text-sm leading-7 text-slate-300 sm:text-base sm:leading-7"
                style={{ marginTop: "22px" }}
              >
                <strong className="font-semibold text-white">
                  PixelVerse – Technology &amp; Digital Innovation Hub
                </strong>{" "}
                is a multi-disciplinary technology and creative enterprise based
                in <strong className="font-semibold text-blue-300">Lahore, Pakistan</strong>.
                Instead of coordinating with multiple vendors, individuals,
                students, startups, and businesses can access five specialized
                digital departments in a single unified hub.
              </p>

              {/* Quick Corporate Facts Row */}
              <div
                className="grid w-full max-w-[640px] grid-cols-2 gap-4 sm:grid-cols-4"
                style={{ marginTop: "32px" }}
              >
                <div
                  className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md"
                  style={{ padding: "16px" }}
                >
                  <p className="text-xl font-extrabold text-blue-400">5</p>
                  <p className="mt-1 text-xs text-slate-400">Specialized Units</p>
                </div>

                <div
                  className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md"
                  style={{ padding: "16px" }}
                >
                  <p className="text-xl font-extrabold text-purple-400">Pvt. Ltd.</p>
                  <p className="mt-1 text-xs text-slate-400">Companies Act 2017</p>
                </div>

                <div
                  className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md"
                  style={{ padding: "16px" }}
                >
                  <p className="text-xl font-extrabold text-cyan-400">5</p>
                  <p className="mt-1 text-xs text-slate-400">Co-Founders</p>
                </div>

                <div
                  className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md"
                  style={{ padding: "16px" }}
                >
                  <p className="text-xl font-extrabold text-pink-400">Lahore</p>
                  <p className="mt-1 text-xs text-slate-400">Commercial Hub</p>
                </div>
              </div>
            </div>

            {/* Right Corporate Identity Card */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-3xl border border-blue-400/25 bg-gradient-to-br from-[#0e1633]/95 via-[#0b1026]/95 to-[#161238]/95 backdrop-blur-xl"
                style={{
                  padding: "32px",
                  boxShadow: "0 0 50px rgba(59, 130, 246, 0.18)",
                }}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between border-b border-white/10 pb-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#9333ea] text-lg font-black text-white shadow-lg">
                        P
                      </div>
                      <div>
                        <h2 className="text-base font-bold text-white">
                          Corporate Profile
                        </h2>
                        <p className="text-xs text-slate-400">
                          Governance &amp; Structure
                        </p>
                      </div>
                    </div>

                    <span
                      className="rounded-full border border-emerald-400/35 bg-emerald-500/10 text-[11px] font-semibold text-emerald-300"
                      style={{ padding: "4px 12px" }}
                    >
                      SECP &amp; FBR
                    </span>
                  </div>

                  <ul className="mt-6 flex flex-col gap-4 text-sm">
                    <li className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                      <span className="text-slate-400">Registered Name</span>
                      <span className="text-right font-semibold text-white">
                        PixelVerse (Pvt.) Ltd.
                      </span>
                    </li>

                    <li className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                      <span className="text-slate-400">Legal Framework</span>
                      <span className="text-right font-semibold text-blue-300">
                        Companies Act, 2017
                      </span>
                    </li>

                    <li className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                      <span className="text-slate-400">Regulators</span>
                      <span className="text-right font-semibold text-slate-200">
                        SECP &amp; FBR (Pakistan)
                      </span>
                    </li>

                    <li className="flex items-start justify-between gap-4 border-b border-white/[0.06] pb-3.5">
                      <span className="text-slate-400">Headquarters</span>
                      <span className="inline-flex items-center gap-1.5 text-right font-semibold text-slate-200">
                        <MapPin size={14} className="text-purple-400" />
                        Lahore, Pakistan
                      </span>
                    </li>

                    <li className="flex items-start justify-between gap-4">
                      <span className="text-slate-400">Founding Structure</span>
                      <span className="inline-flex items-center gap-1.5 text-right font-semibold text-slate-200">
                        <Users size={14} className="text-cyan-400" />
                        5 Equal Shareholders
                      </span>
                    </li>
                  </ul>

                  <div
                    className="mt-6 flex items-center gap-3 rounded-2xl border border-blue-400/20 bg-blue-500/[0.07]"
                    style={{ padding: "14px 16px" }}
                  >
                    <ShieldCheck size={20} className="shrink-0 text-blue-400" />
                    <p className="text-xs leading-relaxed text-slate-300">
                      Incorporated with separate legal personality, limited
                      liability protection, and scalable share capital.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. VISION & MISSION ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "72px",
          }}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Vision Card */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-blue-400/25 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/55"
              style={{ padding: "34px" }}
            >
              <div className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-blue-500/20 blur-3xl transition-opacity group-hover:opacity-100" />

              <div className="relative z-10">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/40 bg-blue-500/15 text-blue-400"
                >
                  <Compass size={24} />
                </div>

                <span className="block text-xs font-bold uppercase tracking-[2px] text-blue-400">
                  Our Vision
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-white">
                  Leading Pakistan&apos;s Digital Innovation
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  To become a trusted technology and digital innovation hub in
                  Pakistan by delivering modern, creative, and forward-thinking
                  solutions that empower the next generation of businesses and
                  creators.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-purple-400/25 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/55"
              style={{ padding: "34px" }}
            >
              <div className="pointer-events-none absolute -right-12 -bottom-12 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl transition-opacity group-hover:opacity-100" />

              <div className="relative z-10">
                <div
                  className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-purple-400"
                >
                  <Target size={24} />
                </div>

                <span className="block text-xs font-bold uppercase tracking-[2px] text-purple-400">
                  Our Mission
                </span>
                <h2 className="mt-2 text-2xl font-extrabold text-white">
                  Accessible, Affordable &amp; Reliable Tech
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
                  To make advanced technology, AI automation, digital media, and
                  prototyping services easily accessible, affordable, and
                  genuinely useful for individuals, students, and enterprises.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 3. OUR 5 CORE DEPARTMENTS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "80px",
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
                5 Specialized Divisions
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/70" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
              One Hub,{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Five Powerhouse Divisions
              </span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
              Every department inside PixelVerse operates with dedicated
              specialists and industry-grade equipment.
            </p>
          </div>

          {/* 5 Departments Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, idx) => {
              const Icon = dept.icon;
              const gradId = `about-dept-wave-${idx}`;

              return (
                <div
                  key={dept.code}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/50"
                  style={{ padding: "28px" }}
                >
                  {/* Luminous Bottom Wave */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-70 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={dept.waveStart} stopOpacity="0.16" />
                        <stop offset="50%" stopColor={dept.waveEnd} stopOpacity="0.55" />
                        <stop offset="100%" stopColor={dept.waveStart} stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,65 C85,28 195,88 300,32 L300,95 L0,95 Z"
                      fill={`url(#${gradId})`}
                    />
                    <path
                      d="M0,65 C85,28 195,88 300,32"
                      fill="none"
                      stroke={dept.waveEnd}
                      strokeWidth="1.75"
                      strokeOpacity="0.65"
                    />
                  </svg>

                  <div className="relative z-10">
                    <div className="mb-5 flex items-center justify-between">
                      <div
                        className="flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor: dept.iconBg,
                          borderColor: dept.iconBorder,
                        }}
                      >
                        <Icon size={24} className={dept.color} strokeWidth={1.8} />
                      </div>

                      <span
                        className={`rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold tracking-wide ${dept.color}`}
                        style={{ padding: "5px 12px" }}
                      >
                        {dept.code}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white">{dept.title}</h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                      {dept.description}
                    </p>
                  </div>

                  <div className="relative z-10 mt-7">
                    <Link
                      to="/services"
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${dept.color}`}
                    >
                      <span>Explore {dept.code}</span>
                      <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4. FOUNDING LEADERSHIP TEAM ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "80px",
          }}
        >
          <div className="mb-12 flex flex-col items-center text-center">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-blue-400/70" />
              <span
                className="rounded-full border border-purple-400/35 bg-[#0d1530]/90 text-xs font-medium tracking-wide text-purple-200"
                style={{
                  padding: "6px 18px",
                  boxShadow: "0 0 20px rgba(168,85,247,0.25)",
                }}
              >
                Leadership &amp; Governance
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/70" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px]">
              5 Founding{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Executive Leaders
              </span>
            </h2>

            <p className="mt-2.5 max-w-2xl text-sm text-slate-400 sm:text-base">
              PixelVerse is led by five co-founding partners, each owning a
              dedicated operational, technical, creative, or legal portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {leadership.map((leader) => {
              const Icon = leader.icon;
              return (
                <div
                  key={leader.role}
                  className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/45"
                  style={{ padding: "28px" }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          backgroundColor: leader.badgeBg,
                          borderColor: leader.badgeBorder,
                        }}
                      >
                        <Icon size={22} className={leader.color} />
                      </div>

                      <span
                        className="rounded-full border border-white/10 bg-white/[0.04] text-[11px] font-medium text-slate-300"
                        style={{ padding: "5px 12px" }}
                      >
                        {leader.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-white">
                      {leader.role}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300/85">
                      {leader.responsibility}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 5. WHO WE SERVE & FUTURE ROADMAP ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "96px",
          }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Target Market (6 cols) */}
            <div
              className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md lg:col-span-6"
              style={{ padding: "32px" }}
            >
              <span className="text-xs font-bold uppercase tracking-[2px] text-blue-400">
                Who We Serve
              </span>
              <h3 className="mt-2 text-2xl font-extrabold text-white">
                Built for Creators, Students &amp; Businesses
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Designed to serve Lahore&apos;s academic, entrepreneurial, and
                commercial communities.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {targetAudience.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03]"
                      style={{ padding: "12px 14px" }}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs font-medium text-slate-200 sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Future Roadmap (6 cols) */}
            <div
              className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md lg:col-span-6"
              style={{ padding: "32px" }}
            >
              <div className="flex items-center gap-2 text-purple-400">
                <Globe size={16} />
                <span className="text-xs font-bold uppercase tracking-[2px]">
                  Future Roadmap
                </span>
              </div>
              <h3 className="mt-2 text-2xl font-extrabold text-white">
                Scaling Across Pakistan
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Our long-term roadmap to establish PixelVerse as a premier
                national technology brand.
              </p>

              <ul className="mt-6 flex flex-col gap-3.5">
                {futureRoadmap.map((goal) => (
                  <li key={goal} className="flex items-start gap-3 text-sm text-slate-200">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-purple-400"
                    />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-r from-[#0d1533]/95 via-[#14143b]/95 to-[#0d1533]/95"
            style={{
              marginTop: "40px",
              padding: "30px 36px",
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
                    Ready to build with PixelVerse?
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Connect with our Lahore team to launch your next AI, web,
                    media, or 3D project.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] text-xs font-semibold text-white transition hover:border-purple-400/60 hover:bg-white/[0.09] sm:text-sm"
                  style={{ padding: "13px 24px" }}
                >
                  <span>Explore Services</span>
                </Link>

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
        </div>
      </section>
    </main>
  );
}

export default About;