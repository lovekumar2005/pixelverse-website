import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  CheckCircle2,
  Compass,
  Wrench,
  Rocket,
} from "lucide-react";
import { servicesData } from "../data/servicesData";

function Services() {
  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  const processSteps = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description:
        "We map your goals, timeline, and technical requirements across our specialized departments.",
      icon: Compass,
      accent: "text-sky-400",
      badgeBg: "rgba(56, 189, 248, 0.14)",
      badgeBorder: "rgba(56, 189, 248, 0.35)",
    },
    {
      step: "02",
      title: "Agile Build & Production",
      description:
        "Dedicated engineers, designers, and studio specialists craft and test your deliverable.",
      icon: Wrench,
      accent: "text-purple-400",
      badgeBg: "rgba(168, 85, 247, 0.14)",
      badgeBorder: "rgba(192, 132, 252, 0.35)",
    },
    {
      step: "03",
      title: "Launch & Ongoing Support",
      description:
        "Seamless deployment, team handover, and reliable post-launch optimization.",
      icon: Rocket,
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
        <div className="absolute left-1/2 top-[45%] h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[150px]" />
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

      {/* ================= CENTERED HERO HEADER ================= */}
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
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-sky-400/35 bg-[#0e1938]/90 backdrop-blur-md"
              style={{
                marginBottom: "24px",
                padding: "8px 20px",
                boxShadow: "0 0 24px rgba(56, 189, 248, 0.22)",
              }}
            >
              <Layers size={15} className="text-sky-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                Five Specialized Departments · One Hub
              </span>
            </div>

            {/* Heading */}
            <h1 className="w-full text-center text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Explore Our{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Digital Services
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
              PixelVerse brings five dedicated technology and creative divisions
              together in Lahore. Select any department below to explore its
              full capabilities, deliverables, and packages.
            </p>

            {/* Centered Quick Department Jump Pills */}
            <div
              className="flex w-full flex-wrap items-center justify-center gap-3"
              style={{ marginTop: "32px" }}
            >
              {servicesData.map((service) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={service.slug}
                    to={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] text-xs font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/[0.09] hover:text-white"
                    style={{ padding: "9px 18px" }}
                  >
                    <Icon size={14} className={service.color} />
                    <span>{service.brandName}</span>
                    <ArrowUpRight
                      size={13}
                      className="text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 5 SERVICE BOXES GRID ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "84px",
          }}
        >
          {/* Top Row: 3 Boxes | Bottom Row: 2 Wide Boxes */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
            {servicesData.map((service, idx) => {
              const Icon = service.icon;
              const gradId = `services-page-wave-${idx}`;
              const colSpanClass = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

              return (
                <div
                  key={service.slug}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_14px_38px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-sky-400/55 hover:shadow-[0_18px_46px_rgba(56,189,248,0.18)] ${colSpanClass}`}
                  style={{ padding: "34px" }}
                >
                  {/* Top Glowing Edge Accent */}
                  <div
                    className="absolute left-0 right-0 top-0 h-[3px] opacity-85 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background: `linear-gradient(90deg, ${service.waveStart}, ${service.waveEnd}, transparent)`,
                    }}
                  />

                  {/* Subtle Radial Glow Behind Icon */}
                  <div
                    className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 rounded-full opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40"
                    style={{ backgroundColor: service.waveStart }}
                  />

                  {/* Luminous Bottom Wave SVG */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-80 transition-opacity duration-500 group-hover:opacity-100"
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
                          stopOpacity="0.2"
                        />
                        <stop
                          offset="50%"
                          stopColor={service.waveEnd}
                          stopOpacity="0.62"
                        />
                        <stop
                          offset="100%"
                          stopColor={service.waveStart}
                          stopOpacity="0.24"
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
                      strokeOpacity="0.8"
                    />
                  </svg>

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div
                      className="flex items-center justify-between gap-3"
                      style={{ marginBottom: "24px" }}
                    >
                      <div
                        className="flex shrink-0 items-center justify-center rounded-2xl border shadow-inner transition-transform duration-300 group-hover:scale-110"
                        style={{
                          width: "56px",
                          height: "56px",
                          backgroundColor: service.iconBg,
                          borderColor: service.iconBorder,
                        }}
                      >
                        <Icon
                          size={28}
                          className={service.color}
                          strokeWidth={1.9}
                        />
                      </div>

                      <span
                        className={`rounded-full border border-white/15 bg-white/[0.06] text-xs font-bold tracking-wide ${service.color}`}
                        style={{ padding: "6px 14px" }}
                      >
                        {service.brandName}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                      {service.title}
                    </h2>

                    <p
                      className="text-sm leading-relaxed text-slate-200/90"
                      style={{ marginTop: "12px" }}
                    >
                      {service.shortDesc}
                    </p>

                    {/* Key Sub-services Preview */}
                    <ul
                      className="flex flex-col border-t border-white/10"
                      style={{
                        marginTop: "24px",
                        paddingTop: "20px",
                        gap: "12px",
                      }}
                    >
                      {service.features.map((feat) => (
                        <li
                          key={feat.name}
                          className="flex items-center gap-2.5 text-xs font-medium text-slate-200 sm:text-sm"
                        >
                          <CheckCircle2
                            size={16}
                            className={`shrink-0 ${service.color}`}
                          />
                          <span>{feat.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Action Row -> Navigates to Dedicated Service Page */}
                  <div
                    className="relative z-10 flex items-center justify-between border-t border-white/10"
                    style={{ marginTop: "32px", paddingTop: "18px" }}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className={`inline-flex items-center gap-2 text-sm font-bold ${service.color}`}
                    >
                      <span>View {service.brandName} Page</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1.5"
                      />
                    </Link>

                    <Link
                      to={`/services/${service.slug}`}
                      aria-label={`Open ${service.brandName} page`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white transition-all duration-300 group-hover:border-white/50 group-hover:bg-white/20"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= HOW WE DELIVER (3-STEP WORKFLOW) ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "8px",
            paddingBottom: "108px",
          }}
        >
          <div
            className="flex flex-col items-center text-center"
            style={{ marginBottom: "48px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginBottom: "16px" }}
            >
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-purple-400/80" />
              <span
                className="rounded-full border border-purple-400/35 bg-[#121638] text-xs font-semibold uppercase tracking-wider text-purple-200"
                style={{
                  padding: "7px 20px",
                  boxShadow: "0 0 22px rgba(168,85,247,0.22)",
                }}
              >
                Simple Workflow
              </span>
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-sky-400/80" />
            </div>

            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              From Concept to{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Production
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {processSteps.map((item) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={item.step}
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
                      <StepIcon size={22} className={item.accent} />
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
                    {item.description}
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
                    Need a custom multi-service bundle?
                  </h3>
                  <p
                    className="text-sm text-slate-200"
                    style={{ marginTop: "4px" }}
                  >
                    Combine website development, AI chatbots, and product media
                    in one unified package.
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                style={{
                  padding: "14px 28px",
                  boxShadow: "0 0 28px rgba(99, 102, 241, 0.5)",
                }}
              >
                <span>Request Custom Quote</span>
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

export default Services;
