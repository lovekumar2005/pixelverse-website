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
  TrendingUp,
  Briefcase,
  Cpu,
  GraduationCap,
  Store,
  Rocket,
  ShoppingBag,
  Video,
  CheckCircle2,
  Globe,
} from "lucide-react";

import love from "../assets/images/love.png";
import aleema from "../assets/images/aleema.jpeg";
import raheela from "../assets/images/raheela.jpeg";
import asad from "../assets/images/asad.jpeg";
import harish from "../assets/images/harish.jpeg";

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
        "AI-powered chatbots, WhatsApp automation, customer support workflows, and intelligent business process automation.",
      icon: Bot,
      color: "text-sky-400",
      iconBg: "rgba(56, 189, 248, 0.14)",
      iconBorder: "rgba(56, 189, 248, 0.35)",
      topBorder: "from-sky-400 via-cyan-400 to-transparent",
      waveStart: "#38bdf8",
      waveEnd: "#06b6d4",
    },
    {
      code: "WebCraft",
      title: "Website Development",
      description:
        "Custom business websites, full-featured e-commerce platforms, modern UI/UX design, and scalable web applications.",
      icon: Code2,
      color: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.14)",
      iconBorder: "rgba(192, 132, 252, 0.35)",
      topBorder: "from-purple-400 via-indigo-400 to-transparent",
      waveStart: "#a855f7",
      waveEnd: "#6366f1",
    },
    {
      code: "ClickStudio",
      title: "Photography & Videography",
      description:
        "Commercial photography, e-commerce product shoots, promotional brand videos, and post-production editing.",
      icon: Camera,
      color: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.14)",
      iconBorder: "rgba(244, 114, 182, 0.35)",
      topBorder: "from-pink-400 via-rose-400 to-transparent",
      waveStart: "#ec4899",
      waveEnd: "#a855f7",
    },
    {
      code: "PrintLab",
      title: "3D Printing Services",
      description:
        "High-precision 3D model printing, customized merchandise, and rapid engineering prototypes for students and startups.",
      icon: Box,
      color: "text-cyan-300",
      iconBg: "rgba(34, 211, 238, 0.14)",
      iconBorder: "rgba(103, 232, 249, 0.35)",
      topBorder: "from-cyan-300 via-blue-400 to-transparent",
      waveStart: "#22d3ee",
      waveEnd: "#3b82f6",
    },
    {
      code: "GameZone",
      title: "Gaming & Interactive Tech",
      description:
        "Next-gen gaming setups, competitive community tournaments, and immersive interactive experiences for enthusiasts.",
      icon: Gamepad2,
      color: "text-indigo-400",
      iconBg: "rgba(99, 102, 241, 0.14)",
      iconBorder: "rgba(129, 140, 248, 0.35)",
      topBorder: "from-indigo-400 via-purple-400 to-transparent",
      waveStart: "#6366f1",
      waveEnd: "#a855f7",
    },
  ];

  const partners = [
    {
      id: 1,
      name: "Love Kumar",
      role: "Managing Partner / CEO",
      badge: "CEO & Founder",
      initials: "LK",
      departments:
        "Overall executive leadership, ChatFlow (AI Automation), and WebCraft (Website Development).",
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
      badge: "Growth & Sales",
      initials: "HA",
      departments:
        "Brand marketing, sales strategy, promotional campaigns, and client acquisition.",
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
      badge: "Finance & Legal",
      initials: "RB",
      departments:
        "Financial planning, budgeting, accounting, financial records, and SECP/FBR compliance.",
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
      badge: "Operations",
      initials: "AB",
      departments:
        "Daily hub operations, administration, cross-team coordination, and documentation.",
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
      badge: "Tech & Labs",
      initials: "AS",
      departments:
        "Technical operations across ClickStudio photography, PrintLab 3D printing, and GameZone.",
      gradient: "from-cyan-500 via-blue-600 to-purple-700",
      ringColor: "rgba(34, 211, 238, 0.55)",
      roleColor: "text-cyan-300",
      icon: Cpu,
      imageUrl: asad,
    },
  ];

  const targetAudience = [
    { label: "Students & University Communities", icon: GraduationCap },
    { label: "Small & Medium-Sized Businesses (SMEs)", icon: Store },
    { label: "Startups & Entrepreneurs", icon: Rocket },
    { label: "Online Businesses & E-Commerce Stores", icon: ShoppingBag },
    { label: "Content Creators & Commercial Brands", icon: Video },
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

      {/* ================= 1. HERO & CORPORATE STORY ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "64px",
            paddingBottom: "84px",
          }}
        >
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Story Column */}
            <div className="flex flex-col items-start text-left lg:col-span-7">
              <div
                className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/30 bg-[#0e1938]/90 backdrop-blur-md"
                style={{
                  marginBottom: "24px",
                  padding: "8px 18px",
                  boxShadow: "0 0 24px rgba(56, 189, 248, 0.2)",
                }}
              >
                <Building2 size={15} className="text-sky-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                  About PixelVerse · Lahore, Pakistan
                </span>
              </div>

              <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]">
                Technology &amp; Creative
                <span className="mt-1.5 block bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                  Innovation Under One Roof
                </span>
              </h1>

              <p
                className="max-w-[640px] text-sm leading-7 text-slate-300 sm:text-base sm:leading-8"
                style={{ marginTop: "22px" }}
              >
                <strong className="font-bold text-white">
                  PixelVerse – Technology &amp; Digital Innovation Hub
                </strong>{" "}
                is a multi-disciplinary technology and creative enterprise based
                in{" "}
                <strong className="font-semibold text-sky-300">
                  Lahore, Pakistan
                </strong>
                . Instead of coordinating across fragmented vendors, students,
                startups, and businesses access five specialized digital
                divisions inside one unified ecosystem.
              </p>

              {/* Quick Corporate Facts Row */}
              <div
                className="grid w-full max-w-[640px] grid-cols-2 gap-4 sm:grid-cols-4"
                style={{ marginTop: "34px" }}
              >
                {[
                  {
                    value: "05",
                    label: "Specialized Units",
                    color: "text-sky-400",
                  },
                  {
                    value: "Partnership Firm",
                    label: "Partnership Act, 1932",
                    color: "text-purple-400",
                  },
                  {
                    value: "05",
                    label: "Founding Partners",
                    color: "text-cyan-300",
                  },
                  {
                    value: "Lahore",
                    label: "Commercial Hub",
                    color: "text-pink-400",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-white/15 bg-[#0d1530]/90 backdrop-blur-md"
                    style={{ padding: "18px 16px" }}
                  >
                    <p className={`text-xl font-black ${item.color}`}>
                      {item.value}
                    </p>
                    <p
                      className="text-xs font-medium text-slate-300"
                      style={{ marginTop: "4px" }}
                    >
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Corporate Identity Card */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-3xl border border-sky-400/25 bg-gradient-to-br from-[#10193a]/95 via-[#0b1128]/95 to-[#17133d]/95 backdrop-blur-xl"
                style={{
                  padding: "34px",
                  boxShadow: "0 16px 50px rgba(30, 41, 82, 0.55)",
                }}
              >
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple-500/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />

                <div className="relative z-10">
                  <div
                    className="flex items-center justify-between border-b border-white/10"
                    style={{ paddingBottom: "20px" }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#9333ea] text-lg font-black text-white shadow-lg"
                        style={{ width: "44px", height: "44px" }}
                      >
                        P
                      </div>
                      <div>
                        <h2 className="text-base font-extrabold text-white">
                          Corporate Profile
                        </h2>
                        <p className="text-xs text-slate-400">
                          Governance &amp; Legal Structure
                        </p>
                      </div>
                    </div>

                    <span
                      className="rounded-full border border-emerald-400/35 bg-emerald-500/15 text-[11px] font-bold text-emerald-300"
                      style={{ padding: "5px 12px" }}
                    >
                      SECP &amp; FBR
                    </span>
                  </div>

                  <ul
                    className="flex flex-col text-sm"
                    style={{ marginTop: "22px", gap: "15px" }}
                  >
                    <li
                      className="flex items-center justify-between gap-4 border-b border-white/[0.08]"
                      style={{ paddingBottom: "14px" }}
                    >
                      <span className="text-slate-400">Registered Name</span>
                      <span className="text-right font-bold text-white">
                        PixelVerse – Technology & Digital Innovation Hub
                      </span>
                    </li>

                    <li
                      className="flex items-center justify-between gap-4 border-b border-white/[0.08]"
                      style={{ paddingBottom: "14px" }}
                    >
                      <span className="text-slate-400">Legal Framework</span>
                      <span className="text-right font-semibold text-sky-300">
                        Partnership Act, 1932
                      </span>
                    </li>

                    <li
                      className="flex items-center justify-between gap-4 border-b border-white/[0.08]"
                      style={{ paddingBottom: "14px" }}
                    >
                      <span className="text-slate-400">Regulators</span>
                      <span className="text-right font-semibold text-slate-200">
                        Registrar of Firms & FBR (Pakistan)
                      </span>
                    </li>

                    <li
                      className="flex items-center justify-between gap-4 border-b border-white/[0.08]"
                      style={{ paddingBottom: "14px" }}
                    >
                      <span className="text-slate-400">Headquarters</span>
                      <span className="inline-flex items-center gap-1.5 text-right font-semibold text-slate-200">
                        <MapPin size={14} className="text-purple-400" />
                        Lahore, Pakistan
                      </span>
                    </li>

                    <li className="flex items-center justify-between gap-4">
                      <span className="text-slate-400">Ownership</span>
                      <span className="inline-flex items-center gap-1.5 text-right font-semibold text-slate-200">
                        <Users size={14} className="text-cyan-300" />5 Founding
                        Partners
                      </span>
                    </li>
                  </ul>

                  <div
                    className="flex items-center gap-3 rounded-2xl border border-sky-400/25 bg-sky-500/[0.08]"
                    style={{ marginTop: "24px", padding: "14px 16px" }}
                  >
                    <ShieldCheck size={20} className="shrink-0 text-sky-400" />
                    <p className="text-xs leading-relaxed text-slate-200">
                      Structured with separate legal personality, limited
                      liability protection, and transparent governance.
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
            paddingBottom: "84px",
          }}
        >
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
            {/* Vision Card */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-sky-400/25 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/55"
              style={{ padding: "36px" }}
            >
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-sky-500/20 blur-3xl" />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center justify-center rounded-xl border border-sky-400/40 bg-sky-500/15 text-sky-400"
                  style={{ width: "50px", height: "50px", marginBottom: "20px" }}
                >
                  <Compass size={24} />
                </div>

                <span className="block text-xs font-extrabold uppercase tracking-[2px] text-sky-400">
                  Our Vision
                </span>
                <h2
                  className="text-2xl font-extrabold text-white"
                  style={{ marginTop: "8px" }}
                >
                  Leading Pakistan&apos;s Digital Innovation
                </h2>
                <p
                  className="text-sm leading-7 text-slate-300 sm:text-base"
                  style={{ marginTop: "14px" }}
                >
                  To become a trusted technology and digital innovation hub in
                  Pakistan by delivering modern, creative, and forward-thinking
                  solutions that empower the next generation of businesses and
                  creators.
                </p>
              </div>
            </div>

            {/* Mission Card */}
            <div
              className="group relative overflow-hidden rounded-2xl border border-purple-400/25 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-purple-400/55"
              style={{ padding: "36px" }}
            >
              <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-purple-500/20 blur-3xl" />

              <div className="relative z-10">
                <div
                  className="inline-flex items-center justify-center rounded-xl border border-purple-400/40 bg-purple-500/15 text-purple-400"
                  style={{ width: "50px", height: "50px", marginBottom: "20px" }}
                >
                  <Target size={24} />
                </div>

                <span className="block text-xs font-extrabold uppercase tracking-[2px] text-purple-400">
                  Our Mission
                </span>
                <h2
                  className="text-2xl font-extrabold text-white"
                  style={{ marginTop: "8px" }}
                >
                  Accessible, Affordable &amp; Reliable Tech
                </h2>
                <p
                  className="text-sm leading-7 text-slate-300 sm:text-base"
                  style={{ marginTop: "14px" }}
                >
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
            paddingBottom: "88px",
          }}
        >
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "52px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-sky-400/80" />
              <span
                className="rounded-full border border-sky-400/35 bg-[#0e1938] text-xs font-semibold uppercase tracking-wider text-sky-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 22px rgba(56,189,248,0.22)",
                }}
              >
                5 Specialized Divisions
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/80" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              One Hub,{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Five Powerhouse Divisions
              </span>
            </h2>

            <p
              className="max-w-2xl text-sm text-slate-300 sm:text-base"
              style={{ marginTop: "12px" }}
            >
              Every department inside PixelVerse operates with dedicated
              specialists and industry-grade tools.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept, idx) => {
              const Icon = dept.icon;
              const gradId = `about-dept-wave-${idx}`;

              return (
                <div
                  key={dept.code}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-400/50"
                  style={{ padding: "30px" }}
                >
                  {/* Top Glowing Accent Line */}
                  <div
                    className={`absolute left-0 right-0 top-0 h-[3px] bg-gradient-to-r ${dept.topBorder} opacity-85`}
                  />

                  {/* Luminous Bottom Wave */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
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
                          stopColor={dept.waveStart}
                          stopOpacity="0.18"
                        />
                        <stop
                          offset="50%"
                          stopColor={dept.waveEnd}
                          stopOpacity="0.6"
                        />
                        <stop
                          offset="100%"
                          stopColor={dept.waveStart}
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
                      stroke={dept.waveEnd}
                      strokeWidth="1.8"
                      strokeOpacity="0.75"
                    />
                  </svg>

                  <div className="relative z-10">
                    <div
                      className="flex items-center justify-between gap-3"
                      style={{ marginBottom: "22px" }}
                    >
                      <div
                        className="flex shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          width: "50px",
                          height: "50px",
                          backgroundColor: dept.iconBg,
                          borderColor: dept.iconBorder,
                        }}
                      >
                        <Icon
                          size={24}
                          className={dept.color}
                          strokeWidth={1.9}
                        />
                      </div>

                      <span
                        className={`rounded-full border border-white/15 bg-white/[0.06] text-xs font-bold tracking-wide ${dept.color}`}
                        style={{ padding: "5px 13px" }}
                      >
                        {dept.code}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white">
                      {dept.title}
                    </h3>

                    <p
                      className="text-sm leading-relaxed text-slate-200/90"
                      style={{ marginTop: "10px" }}
                    >
                      {dept.description}
                    </p>
                  </div>

                  <div
                    className="relative z-10 border-t border-white/10"
                    style={{ marginTop: "28px", paddingTop: "16px" }}
                  >
                    <Link
                      to="/services"
                      className={`inline-flex items-center gap-1.5 text-sm font-bold ${dept.color}`}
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

      {/* ================= 4. FOUNDING PARTNERS (5 BOXES) ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "88px",
          }}
        >
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "52px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-sky-400/80" />
              <span
                className="rounded-full border border-purple-400/35 bg-[#121638] text-xs font-semibold uppercase tracking-wider text-purple-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 22px rgba(168,85,247,0.22)",
                }}
              >
                Leadership Team
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/80" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px]">
              Meet Our{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Founding Partners
              </span>
            </h2>

            <p
              className="max-w-2xl text-sm text-slate-300 sm:text-base"
              style={{ marginTop: "12px" }}
            >
              PixelVerse is led by five co-founding partners, each owning a
              dedicated operational, technical, commercial, or financial
              portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {partners.map((partner) => {
              const RoleIcon = partner.icon;
              return (
                <div
                  key={partner.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#111936]/95 to-[#090e22]/95 shadow-[0_14px_34px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-purple-400/50"
                  style={{ padding: "28px 22px" }}
                >
                  <div>
                    {/* Top Badge & Icon */}
                    <div
                      className="flex items-center justify-between gap-2"
                      style={{ marginBottom: "22px" }}
                    >
                      <span
                        className="rounded-full border border-white/15 bg-white/[0.06] text-[11px] font-semibold text-slate-200"
                        style={{ padding: "5px 12px" }}
                      >
                        {partner.badge}
                      </span>
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04]">
                        <RoleIcon size={15} className={partner.roleColor} />
                      </div>
                    </div>

                    {/* Partner Avatar */}
                    <div
                      className="flex justify-center"
                      style={{ marginBottom: "20px" }}
                    >
                      <div
                        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border-2 bg-gradient-to-br ${partner.gradient} shadow-lg transition-transform duration-300 group-hover:scale-105`}
                        style={{
                          width: "92px",
                          height: "92px",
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
                      <h3 className="text-lg font-extrabold text-white">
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

                  {/* Departmental Responsibilities */}
                  <div
                    className="rounded-xl border border-white/10 bg-white/[0.04] text-center"
                    style={{ marginTop: "22px", padding: "15px 12px" }}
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

      {/* ================= 5. WHO WE SERVE & FUTURE ROADMAP ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "108px",
          }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Target Market (6 cols) */}
            <div
              className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 backdrop-blur-md lg:col-span-6"
              style={{ padding: "36px" }}
            >
              <span className="text-xs font-extrabold uppercase tracking-[2px] text-sky-400">
                Who We Serve
              </span>
              <h3
                className="text-2xl font-extrabold text-white"
                style={{ marginTop: "8px" }}
              >
                Built for Creators, Students &amp; Businesses
              </h3>
              <p
                className="text-sm text-slate-300"
                style={{ marginTop: "8px" }}
              >
                Designed to serve Lahore&apos;s academic, entrepreneurial, and
                commercial communities.
              </p>

              <div
                className="grid grid-cols-1 gap-3.5 sm:grid-cols-2"
                style={{ marginTop: "26px" }}
              >
                {targetAudience.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04]"
                      style={{ padding: "14px 16px" }}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-500/15 text-sky-400">
                        <Icon size={18} />
                      </div>
                      <span className="text-xs font-semibold text-slate-200 sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Future Roadmap (6 cols) */}
            <div
              className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 backdrop-blur-md lg:col-span-6"
              style={{ padding: "36px" }}
            >
              <div className="flex items-center gap-2 text-purple-400">
                <Globe size={16} />
                <span className="text-xs font-extrabold uppercase tracking-[2px]">
                  Future Roadmap
                </span>
              </div>
              <h3
                className="text-2xl font-extrabold text-white"
                style={{ marginTop: "8px" }}
              >
                Scaling Across Pakistan
              </h3>
              <p
                className="text-sm text-slate-300"
                style={{ marginTop: "8px" }}
              >
                Our long-term roadmap to establish PixelVerse as a premier
                national technology brand.
              </p>

              <ul
                className="flex flex-col"
                style={{ marginTop: "26px", gap: "15px" }}
              >
                {futureRoadmap.map((goal) => (
                  <li
                    key={goal}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-200"
                  >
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
            className="relative overflow-hidden rounded-2xl border border-indigo-400/35 bg-gradient-to-r from-[#10193d] via-[#1a184a] to-[#10193d]"
            style={{
              marginTop: "44px",
              padding: "32px 40px",
              boxShadow: "0 14px 50px rgba(30, 41, 82, 0.65)",
            }}
          >
            <div className="pointer-events-none absolute -left-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-purple-500/25 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-1/2 h-36 w-36 -translate-y-1/2 rounded-full bg-sky-500/20 blur-3xl" />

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
                    Ready to build with PixelVerse?
                  </h3>
                  <p
                    className="text-sm text-slate-200"
                    style={{ marginTop: "4px" }}
                  >
                    Connect with our Lahore team to launch your next AI, web,
                    media, or 3D project.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.05] text-sm font-semibold text-white transition hover:border-purple-400/60 hover:bg-white/[0.1]"
                  style={{ padding: "13px 26px" }}
                >
                  <span>Explore Services</span>
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    padding: "13px 28px",
                    boxShadow: "0 0 28px rgba(99, 102, 241, 0.5)",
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
