import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Layers,
  Wallet,
  Users,
  Cpu,
  MapPin,
  CheckCircle2,
  XCircle,
  Award,
  Zap,
  Handshake,
} from "lucide-react";

function WhyChooseUs() {
  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  const quickStats = [
    { value: "5", label: "Specialized Divisions" },
    { value: "100%", label: "Registered with Registrar of Firms & FBR" },
    { value: "Lahore", label: "Commercial Tech Hub" },
  ];

  const pillars = [
    {
      title: "5 Specialized Hubs Under One Roof",
      description:
        "No more juggling separate agencies for AI, web development, product shoots, 3D prototypes, and gaming. ChatFlow, ClickStudio, WebCraft, PrintLab, and GameZone work seamlessly together.",
      icon: Layers,
      color: "text-blue-400",
      iconBg: "rgba(59, 130, 246, 0.16)",
      iconBorder: "rgba(96, 165, 250, 0.45)",
      waveStart: "#3b82f6",
      waveEnd: "#06b6d4",
    },
    {
      title: "Registered Partnership Firm",
      description:
        "Established under Pakistan's Partnership Act, 1932, with a formal partnership deed, transparent financial records, clear partner responsibilities, and structured business governance.",
      icon: ShieldCheck,
      color: "text-emerald-400",
      iconBg: "rgba(16, 185, 129, 0.16)",
      iconBorder: "rgba(52, 211, 153, 0.45)",
      waveStart: "#10b981",
      waveEnd: "#3b82f6",
    },
    {
      title: "Accessible & Transparent Pricing",
      description:
        "Structured packages designed for Pakistani students, university startups, and growing SMEs—delivering studio and enterprise quality without inflated agency retainers.",
      icon: Wallet,
      color: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.16)",
      iconBorder: "rgba(192, 132, 252, 0.45)",
      waveStart: "#8b5cf6",
      waveEnd: "#3b82f6",
    },
    {
      title: "Dedicated Department Leadership",
      description:
        "Every project is overseen by specialized founding leads—from our CTO leading AI and web architecture to our Operations Manager running studio, 3D lab, and gaming workflows.",
      icon: Users,
      color: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.16)",
      iconBorder: "rgba(244, 114, 182, 0.45)",
      waveStart: "#ec4899",
      waveEnd: "#8b5cf6",
    },
    {
      title: "Industry-Grade Studio & Lab Equipment",
      description:
        "Backed by dedicated capital investment in high-performance computing, professional studio lighting & cinema gear, precision 3D printers, and low-latency gaming rigs.",
      icon: Cpu,
      color: "text-cyan-400",
      iconBg: "rgba(34, 211, 238, 0.16)",
      iconBorder: "rgba(103, 232, 249, 0.45)",
      waveStart: "#06b6d4",
      waveEnd: "#3b82f6",
    },
    {
      title: "Accessible Commercial Hub in Lahore",
      description:
        "Centrally located in a commercial district of Lahore for easy in-person consultations, studio shoots, 3D prototype pickups, and squad gaming sessions.",
      icon: MapPin,
      color: "text-indigo-400",
      iconBg: "rgba(99, 102, 241, 0.16)",
      iconBorder: "rgba(129, 140, 248, 0.45)",
      waveStart: "#6366f1",
      waveEnd: "#a855f7",
    },
  ];

  const comparisonRows = [
    {
      feature: "Service Scope",
      pixelverse: "5 integrated departments (AI, Web, Studio, 3D Print, Gaming)",
      traditional: "Fragmented vendors; requires hiring 3–5 separate freelancers",
    },
    {
      feature: "Legal & Corporate Accountability",
      pixelverse: "Registered Partnership Firm under Pakistan's Partnership Act, 1932",
      traditional: "Informal agreements with limited accountability or continuity",
    },
    {
      feature: "Student & Startup Friendliness",
      pixelverse: "Dedicated FYP prototyping, student discounts & startup bundles",
      traditional: "High agency minimums or lack of physical prototyping labs",
    },
    {
      feature: "In-Person Studio & Lab Access",
      pixelverse: "Physical commercial hub in Lahore for shoots, prints & gaming",
      traditional: "Remote-only handoffs with no local studio or 3D hardware",
    },
    {
      feature: "Cross-Department Synergy",
      pixelverse: "Build your website, shoot product media & deploy AI bots together",
      traditional: "Disconnected branding, slow handoffs & inconsistent quality",
    },
  ];

  const commitments = [
    {
      step: "01",
      title: "Clear Timelines & Milestones",
      detail:
        "Every engagement begins with defined deliverables, transparent PKR pricing, and realistic turnaround schedules.",
      icon: Zap,
      accent: "text-sky-400",
      badgeBg: "rgba(56, 189, 248, 0.14)",
      badgeBorder: "rgba(56, 189, 248, 0.35)",
    },
    {
      step: "02",
      title: "Quality-First Execution",
      detail:
        "From clean React code and color-graded 4K edits to calibrated 3D tolerances, every output passes internal review.",
      icon: Award,
      accent: "text-purple-400",
      badgeBg: "rgba(168, 85, 247, 0.14)",
      badgeBorder: "rgba(192, 132, 252, 0.35)",
    },
    {
      step: "03",
      title: "Long-Term Growth Partnership",
      detail:
        "We support you beyond launch with website maintenance, AI prompt tuning, and referral rewards.",
      icon: Handshake,
      accent: "text-cyan-300",
      badgeBg: "rgba(34, 211, 238, 0.14)",
      badgeBorder: "rgba(103, 232, 249, 0.35)",
    },
  ];

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/25 blur-[150px]" />
        <div className="absolute left-1/2 top-[45%] h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[150px]" />
        <div className="absolute bottom-[5%] left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-sky-600/15 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "85px 85px",
          }}
        />
      </div>

      {/* ================= 1. CENTERED HERO HEADER ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "68px",
            paddingBottom: "56px",
          }}
        >
          <div
            className="flex flex-col items-center justify-center text-center"
            style={{
              width: "100%",
              maxWidth: "820px",
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "center",
            }}
          >
            {/* Pill Badge */}
            <div
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-purple-400/35 bg-[#121638]/90 backdrop-blur-md"
              style={{
                marginBottom: "24px",
                padding: "8px 20px",
                boxShadow: "0 0 24px rgba(168, 85, 247, 0.22)",
              }}
            >
              <Sparkles size={15} className="text-purple-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-purple-200">
                The PixelVerse Advantage
              </span>
            </div>

            {/* Heading */}
            <h1 className="w-full text-center text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                PixelVerse?
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="text-center text-sm leading-7 text-slate-300 sm:text-base sm:leading-8"
              style={{
                maxWidth: "680px",
                marginLeft: "auto",
                marginRight: "auto",
                marginTop: "20px",
              }}
            >
              We built PixelVerse in Lahore to eliminate the friction of dealing
              with disconnected agencies—combining corporate reliability, modern
              equipment, and five specialized tech &amp; creative divisions in one
              accessible hub.
            </p>

            {/* Centered Quick Trust Metrics */}
            <div
              className="flex w-full flex-wrap items-center justify-center gap-4"
              style={{ marginTop: "32px" }}
            >
              {quickStats.map((stat) => (
                <div
                  key={stat.label}
                  className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] backdrop-blur-md"
                  style={{ padding: "9px 20px" }}
                >
                  <span className="bg-gradient-to-r from-[#38bdf8] to-[#c084fc] bg-clip-text text-sm font-extrabold text-transparent">
                    {stat.value}
                  </span>
                  <span className="text-xs font-medium text-slate-300">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. 6 CORE ADVANTAGE PILLARS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "84px",
          }}
        >
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const gradId = `why-pillar-wave-${idx}`;

              return (
                <div
                  key={pillar.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-sky-400/55 hover:shadow-[0_18px_46px_rgba(56,189,248,0.18)]"
                  style={{ padding: "32px" }}
                >
                  {/* Top Glowing Edge Accent */}
                  <div
                    className="absolute left-0 right-0 top-0 h-[3px] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${pillar.waveStart}, ${pillar.waveEnd}, transparent)`,
                    }}
                  />

                  {/* Subtle Radial Glow Behind Icon */}
                  <div
                    className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                    style={{ backgroundColor: pillar.waveStart }}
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
                          stopColor={pillar.waveStart}
                          stopOpacity="0.18"
                        />
                        <stop
                          offset="50%"
                          stopColor={pillar.waveEnd}
                          stopOpacity="0.58"
                        />
                        <stop
                          offset="100%"
                          stopColor={pillar.waveStart}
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
                      stroke={pillar.waveEnd}
                      strokeWidth="2"
                      strokeOpacity="0.75"
                    />
                  </svg>

                  <div className="relative z-10">
                    <div
                      className="flex shrink-0 items-center justify-center rounded-2xl border shadow-inner transition-transform duration-300 group-hover:scale-110"
                      style={{
                        width: "52px",
                        height: "52px",
                        marginBottom: "22px",
                        backgroundColor: pillar.iconBg,
                        borderColor: pillar.iconBorder,
                      }}
                    >
                      <Icon
                        size={26}
                        className={pillar.color}
                        strokeWidth={1.9}
                      />
                    </div>

                    <h2 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                      {pillar.title}
                    </h2>

                    <p
                      className="text-sm leading-relaxed text-slate-200/90"
                      style={{ marginTop: "12px" }}
                    >
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 3. PIXELVERSE VS TRADITIONAL VENDORS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "8px",
            paddingBottom: "84px",
          }}
        >
          <div
            className="flex flex-col items-center justify-center text-center"
            style={{
              maxWidth: "760px",
              marginLeft: "auto",
              marginRight: "auto",
              marginBottom: "44px",
              textAlign: "center",
            }}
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
                Side-by-Side Comparison
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-purple-400/80" />
            </div>

            <h2 className="w-full text-center text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              PixelVerse Hub vs.{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Fragmented Vendors
              </span>
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl">
            {/* Top Gradient Accent */}
            <div
              className="h-[3px] w-full"
              style={{
                background:
                  "linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)",
              }}
            />

            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.04]">
                    <th
                      className="text-xs font-bold uppercase tracking-wider text-slate-400"
                      style={{ padding: "22px 28px" }}
                    >
                      Criteria
                    </th>
                    <th
                      className="text-sm font-extrabold text-sky-400"
                      style={{ padding: "22px 28px" }}
                    >
                      PixelVerse Innovation Hub
                    </th>
                    <th
                      className="text-sm font-semibold text-slate-400"
                      style={{ padding: "22px 28px" }}
                    >
                      Traditional Freelancers / Single Agencies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08] text-sm">
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <td
                        className="font-bold text-white"
                        style={{ padding: "22px 28px" }}
                      >
                        {row.feature}
                      </td>
                      <td
                        className="font-medium text-slate-200"
                        style={{ padding: "22px 28px" }}
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-emerald-400"
                          />
                          <span>{row.pixelverse}</span>
                        </div>
                      </td>
                      <td
                        className="text-slate-400"
                        style={{ padding: "22px 28px" }}
                      >
                        <div className="flex items-start gap-3">
                          <XCircle
                            size={18}
                            className="mt-0.5 shrink-0 text-rose-400/80"
                          />
                          <span>{row.traditional}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 4. OUR SERVICE COMMITMENTS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "8px",
            paddingBottom: "108px",
          }}
        >
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {commitments.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/30"
                  style={{ padding: "30px" }}
                >
                  <div
                    className="flex items-center justify-between"
                    style={{ marginBottom: "20px" }}
                  >
                    <div
                      className="flex items-center justify-center rounded-xl border"
                      style={{
                        width: "48px",
                        height: "48px",
                        backgroundColor: item.badgeBg,
                        borderColor: item.badgeBorder,
                      }}
                    >
                      <Icon size={22} className={item.accent} />
                    </div>
                    <span
                      className={`text-2xl font-black tracking-tight opacity-70 ${item.accent}`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-white">
                    {item.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-slate-300"
                    style={{ marginTop: "8px" }}
                  >
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-indigo-400/35 bg-gradient-to-r from-[#10193d] via-[#1a184a] to-[#10193d]"
            style={{
              marginTop: "48px",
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
                    Experience the PixelVerse difference today
                  </h3>
                  <p
                    className="text-sm text-slate-200"
                    style={{ marginTop: "4px" }}
                  >
                    Explore our five divisions or book a free consultation with
                    our Lahore team.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] text-xs font-bold text-white transition hover:border-sky-400/60 hover:bg-white/[0.12] sm:text-sm"
                  style={{ padding: "14px 24px" }}
                >
                  <span>View All Services</span>
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
                  style={{
                    padding: "14px 28px",
                    boxShadow: "0 0 28px rgba(99, 102, 241, 0.5)",
                  }}
                >
                  <span>Get Started</span>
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

export default WhyChooseUs;
