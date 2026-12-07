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

  const pillars = [
    {
      title: "5 Specialized Hubs Under One Roof",
      description:
        "No more juggling separate agencies for AI, web development, product shoots, 3D prototypes, and gaming. ChatFlow, ClickStudio, WebCraft, PrintLab, and GameZone work seamlessly together.",
      icon: Layers,
      color: "text-blue-400",
      iconBg: "rgba(59, 130, 246, 0.14)",
      iconBorder: "rgba(96, 165, 250, 0.4)",
      waveStart: "#3b82f6",
      waveEnd: "#06b6d4",
    },
    {
      title: "SECP & FBR Registered Corporate Trust",
      description:
        "Incorporated as a Private Limited Company under Pakistan's Companies Act, 2017 with formal contracts, transparent billing, and dedicated legal and financial governance.",
      icon: ShieldCheck,
      color: "text-emerald-400",
      iconBg: "rgba(16, 185, 129, 0.14)",
      iconBorder: "rgba(52, 211, 153, 0.4)",
      waveStart: "#10b981",
      waveEnd: "#3b82f6",
    },
    {
      title: "Accessible & Transparent Pricing",
      description:
        "Structured packages designed for Pakistani students, university startups, and growing SMEs—delivering studio and enterprise quality without inflated agency retainers.",
      icon: Wallet,
      color: "text-purple-400",
      iconBg: "rgba(168, 85, 247, 0.14)",
      iconBorder: "rgba(192, 132, 252, 0.4)",
      waveStart: "#8b5cf6",
      waveEnd: "#3b82f6",
    },
    {
      title: "Dedicated Department Leadership",
      description:
        "Every project is overseen by specialized founding leads—from our CTO leading AI and web architecture to our Operations Manager running studio, 3D lab, and gaming workflows.",
      icon: Users,
      color: "text-pink-400",
      iconBg: "rgba(236, 72, 153, 0.14)",
      iconBorder: "rgba(244, 114, 182, 0.4)",
      waveStart: "#ec4899",
      waveEnd: "#8b5cf6",
    },
    {
      title: "Industry-Grade Studio & Lab Equipment",
      description:
        "Backed by dedicated capital investment in high-performance computing, professional studio lighting & cinema gear, precision 3D printers, and low-latency gaming rigs.",
      icon: Cpu,
      color: "text-cyan-400",
      iconBg: "rgba(34, 211, 238, 0.14)",
      iconBorder: "rgba(103, 232, 249, 0.4)",
      waveStart: "#06b6d4",
      waveEnd: "#3b82f6",
    },
    {
      title: "Accessible Commercial Hub in Lahore",
      description:
        "Centrally located in a commercial district of Lahore for easy in-person consultations, studio shoots, 3D prototype pickups, and squad gaming sessions.",
      icon: MapPin,
      color: "text-indigo-400",
      iconBg: "rgba(99, 102, 241, 0.14)",
      iconBorder: "rgba(129, 140, 248, 0.4)",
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
      pixelverse: "SECP-registered Pvt. Ltd. Company under Companies Act, 2017",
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
      title: "Clear Timelines & Milestones",
      detail:
        "Every engagement begins with defined deliverables, transparent PKR pricing, and realistic turnaround schedules.",
      icon: Zap,
    },
    {
      title: "Quality-First Execution",
      detail:
        "From clean React code and color-graded 4K edits to calibrated 3D tolerances, every output passes internal review.",
      icon: Award,
    },
    {
      title: "Long-Term Growth Partnership",
      detail:
        "We support you beyond launch with website maintenance, AI prompt tuning, and referral rewards.",
      icon: Handshake,
    },
  ];

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/25 blur-[150px]" />
        <div className="absolute left-1/2 top-[45%] h-[460px] w-[760px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[150px]" />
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

      {/* ================= 1. HERO HEADER ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "56px",
            paddingBottom: "56px",
          }}
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-purple-400/35 bg-[#0d142d]/90 backdrop-blur-md"
              style={{
                padding: "8px 18px",
                boxShadow: "0 0 24px rgba(168, 85, 247, 0.22)",
              }}
            >
              <Sparkles size={15} className="text-purple-400" />
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                The PixelVerse Advantage
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Why Choose{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                PixelVerse?
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              We built PixelVerse in Lahore to eliminate the friction of dealing
              with disconnected agencies—combining corporate reliability, modern
              equipment, and five specialized tech &amp; creative divisions in one
              accessible hub.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 2. 6 CORE ADVANTAGE PILLARS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "8px",
            paddingBottom: "80px",
          }}
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const gradId = `why-pillar-wave-${idx}`;

              return (
                <div
                  key={pillar.title}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/50"
                  style={{ padding: "30px" }}
                >
                  {/* Luminous Bottom Wave */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-24 w-full opacity-65 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                          offset="0%"
                          stopColor={pillar.waveStart}
                          stopOpacity="0.14"
                        />
                        <stop
                          offset="50%"
                          stopColor={pillar.waveEnd}
                          stopOpacity="0.5"
                        />
                        <stop
                          offset="100%"
                          stopColor={pillar.waveStart}
                          stopOpacity="0.18"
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
                      strokeWidth="1.75"
                      strokeOpacity="0.6"
                    />
                  </svg>

                  <div className="relative z-10">
                    <div
                      className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: pillar.iconBg,
                        borderColor: pillar.iconBorder,
                      }}
                    >
                      <Icon size={24} className={pillar.color} strokeWidth={1.8} />
                    </div>

                    <h2 className="text-lg font-bold text-white sm:text-xl">
                      {pillar.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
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
            paddingBottom: "80px",
          }}
        >
          <div className="mb-10 flex flex-col items-center text-center">
            <span className="text-xs font-bold uppercase tracking-[2px] text-blue-400">
              Side-by-Side Comparison
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              PixelVerse Hub vs.{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] to-[#c084fc] bg-clip-text text-transparent">
                Fragmented Vendors
              </span>
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-xl">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th
                      className="text-xs font-bold uppercase tracking-wider text-slate-400"
                      style={{ padding: "20px 28px" }}
                    >
                      Criteria
                    </th>
                    <th
                      className="text-sm font-extrabold text-blue-400"
                      style={{ padding: "20px 28px" }}
                    >
                      PixelVerse Innovation Hub
                    </th>
                    <th
                      className="text-sm font-semibold text-slate-400"
                      style={{ padding: "20px 28px" }}
                    >
                      Traditional Freelancers / Single Agencies
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07] text-sm">
                  {comparisonRows.map((row) => (
                    <tr
                      key={row.feature}
                      className="transition-colors hover:bg-white/[0.02]"
                    >
                      <td
                        className="font-semibold text-white"
                        style={{ padding: "20px 28px" }}
                      >
                        {row.feature}
                      </td>
                      <td
                        className="text-slate-200"
                        style={{ padding: "20px 28px" }}
                      >
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            size={18}
                            className="mt-0.5 shrink-0 text-emerald-400"
                          />
                          <span>{row.pixelverse}</span>
                        </div>
                      </td>
                      <td
                        className="text-slate-400"
                        style={{ padding: "20px 28px" }}
                      >
                        <div className="flex items-start gap-2.5">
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
            paddingBottom: "96px",
          }}
        >
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {commitments.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#0b1126]/85 backdrop-blur-md"
                  style={{ padding: "28px" }}
                >
                  <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-300">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/85">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-indigo-400/25 bg-gradient-to-r from-[#0d1533]/95 via-[#14143b]/95 to-[#0d1533]/95"
            style={{
              marginTop: "48px",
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
                    Experience the PixelVerse difference today
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Explore our five divisions or book a free consultation with
                    our Lahore team.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/services"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] text-xs font-semibold text-white transition hover:border-purple-400/60 hover:bg-white/[0.09] sm:text-sm"
                  style={{ padding: "13px 24px" }}
                >
                  <span>View All Services</span>
                </Link>

                <Link
                  to="/contact"
                  className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 sm:text-sm"
                  style={{
                    padding: "13px 26px",
                    boxShadow: "0 0 25px rgba(99, 102, 241, 0.4)",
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