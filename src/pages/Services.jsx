import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Layers,
  CheckCircle2,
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

  return (
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/25 blur-[150px]" />
        <div className="absolute bottom-[5%] left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-purple-600/15 blur-[150px]" />

        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "85px 85px",
          }}
        />
      </div>

      {/* ================= HERO HEADER ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "56px",
            paddingBottom: "48px",
          }}
        >
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <div
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-[#0d142d]/90 backdrop-blur-md"
              style={{
                padding: "8px 18px",
                boxShadow: "0 0 24px rgba(59, 130, 246, 0.18)",
              }}
            >
              <Layers size={15} className="text-blue-400" />
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                Five Specialized Departments · One Hub
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Explore Our{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Digital Services
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              PixelVerse brings five dedicated technology and creative divisions
              together in Lahore. Select any department below to explore its
              full capabilities, deliverables, and packages.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 5 SERVICE BOXES GRID ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "96px",
          }}
        >
          {/* Top Row: 3 Boxes | Bottom Row: 2 Centered Boxes */}
          <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-6">
            {servicesData.map((service, idx) => {
              const Icon = service.icon;
              const gradId = `services-page-wave-${idx}`;
              // First 3 cards span 2 cols each (3 across on 6-col grid); last 2 cards span 3 cols each (2 across, filling full width cleanly)
              const colSpanClass =
                idx < 3 ? "lg:col-span-2" : "lg:col-span-3";

              return (
                <div
                  key={service.slug}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-400/50 ${colSpanClass}`}
                  style={{ padding: "32px" }}
                >
                  {/* Luminous Bottom Wave SVG */}
                  <svg
                    viewBox="0 0 300 95"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute bottom-0 left-0 h-28 w-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                  >
                    <defs>
                      <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop
                          offset="0%"
                          stopColor={service.waveStart}
                          stopOpacity="0.16"
                        />
                        <stop
                          offset="50%"
                          stopColor={service.waveEnd}
                          stopOpacity="0.55"
                        />
                        <stop
                          offset="100%"
                          stopColor={service.waveStart}
                          stopOpacity="0.2"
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
                      strokeOpacity="0.65"
                    />
                  </svg>

                  {/* Top Content */}
                  <div className="relative z-10">
                    <div className="mb-6 flex items-center justify-between">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor: service.iconBg,
                          borderColor: service.iconBorder,
                        }}
                      >
                        <Icon
                          size={28}
                          className={service.color}
                          strokeWidth={1.8}
                        />
                      </div>

                      <span
                        className={`rounded-full border border-white/10 bg-white/[0.04] text-xs font-bold tracking-wide ${service.color}`}
                        style={{ padding: "6px 14px" }}
                      >
                        {service.brandName}
                      </span>
                    </div>

                    <h2 className="text-xl font-extrabold text-white sm:text-2xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-300/90">
                      {service.shortDesc}
                    </p>

                    {/* Key Sub-services Preview */}
                    <ul className="mt-6 flex flex-col gap-2.5 border-t border-white/10 pt-5">
                      {service.features.map((feat) => (
                        <li
                          key={feat.name}
                          className="flex items-center gap-2.5 text-xs text-slate-300 sm:text-sm"
                        >
                          <CheckCircle2
                            size={15}
                            className={`shrink-0 ${service.color}`}
                          />
                          <span>{feat.name}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Action Row -> Navigates to Dedicated Service Page */}
                  <div
                    className="relative z-10 flex items-center justify-between"
                    style={{ marginTop: "32px" }}
                  >
                    <Link
                      to={`/services/${service.slug}`}
                      className={`inline-flex items-center gap-2 text-sm font-bold ${service.color}`}
                    >
                      <span>View {service.brandName} Page</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </Link>

                    <Link
                      to={`/services/${service.slug}`}
                      aria-label={`Open ${service.brandName} page`}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-200 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/10 group-hover:text-white"
                    >
                      <ArrowUpRight size={17} />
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
                    Need a custom multi-service bundle?
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Combine website development, AI chatbots, and product media
                    in one unified package.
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