import { Link } from "react-router-dom";
import {
  Code2,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  PackageCheck,
  Users,
  Sparkles,
  Bot,
  Camera,
  Box,
  Gamepad2,
} from "lucide-react";

function WebCraft() {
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
      name: "Business & Corporate Websites",
      detail:
        "Custom multi-page websites built to establish brand authority, showcase services, and generate inbound client inquiries.",
    },
    {
      name: "E-Commerce Websites",
      detail:
        "Complete online storefronts with product catalogs, cart & checkout flows, payment integrations, and order dashboards.",
    },
    {
      name: "Modern Front-End Development",
      detail:
        "Interactive, lightning-fast interfaces built with React, Tailwind CSS, and modern web standards across all screen sizes.",
    },
    {
      name: "Website Redesign & Maintenance",
      detail:
        "Speed optimization, security updates, content updates, and UI refreshes for existing websites.",
    },
  ];

  const deliverables = [
    "Fully Responsive Mobile & Desktop Design",
    "On-Page SEO & Fast Load Optimization",
    "Domain, SSL & Hosting Deployment Setup",
    "Admin Handover & Documentation",
  ];

  const idealFor = [
    "Startups Launching Their First Digital Presence",
    "Retailers Moving Online with E-Commerce",
    "Service Companies & Agencies",
    "Businesses Upgrading Outdated Websites",
  ];

  const otherServices = [
    {
      brand: "ChatFlow",
      title: "AI Automation & Chatbots",
      path: "/services/chatflow",
      icon: Bot,
      color: "text-blue-400",
      bg: "rgba(59, 130, 246, 0.14)",
      border: "rgba(96, 165, 250, 0.4)",
    },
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
    <main className="relative w-full min-w-0 overflow-x-clip bg-[#050816] text-white selection:bg-purple-500/30 selection:text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/20 blur-[150px]" />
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
                    backgroundColor: "rgba(168, 85, 247, 0.14)",
                    borderColor: "rgba(192, 132, 252, 0.4)",
                  }}
                >
                  <Code2 size={24} className="text-purple-400" />
                </div>

                <span
                  className="rounded-full border border-purple-400/35 bg-purple-500/10 text-xs font-bold uppercase tracking-widest text-purple-400"
                  style={{ padding: "6px 16px" }}
                >
                  PixelVerse · WebCraft
                </span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
                Modern Website{" "}
                <span className="bg-gradient-to-r from-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                  Development
                </span>
              </h1>

              <p className="mt-4 text-base font-medium text-purple-400 sm:text-lg">
                Modern, fast, and responsive web solutions engineered to convert.
              </p>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                WebCraft designs and builds high-performance websites and online
                stores tailored to your brand identity—combining clean modern
                UI, mobile responsiveness, SEO readiness, and reliable ongoing
                support.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    padding: "13px 28px",
                    boxShadow: "0 0 28px rgba(168, 85, 247, 0.45)",
                  }}
                >
                  <span>Start a WebCraft Project</span>
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div
                className="rounded-3xl border border-purple-400/25 bg-[#0b1126]/90 backdrop-blur-xl"
                style={{
                  padding: "30px",
                  boxShadow: "0 0 45px rgba(30, 41, 82, 0.45)",
                }}
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <PackageCheck size={22} className="text-purple-400" />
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
                        className="mt-0.5 shrink-0 text-purple-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-7 border-t border-white/10 pt-5">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Users size={15} className="text-purple-400" />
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
            Key WebCraft Capabilities
          </h2>

          <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((item, idx) => (
              <div
                key={item.name}
                className="rounded-2xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-md transition-all duration-300 hover:border-purple-400/45"
                style={{ padding: "28px" }}
              >
                <span
                  className="inline-block rounded-lg border border-purple-400/30 bg-purple-500/10 text-xs font-bold text-purple-400"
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
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1126]/85 transition-all hover:-translate-y-1 hover:border-purple-400/45"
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
            className="relative overflow-hidden rounded-2xl border border-purple-400/25 bg-gradient-to-r from-[#0d1533]/95 via-[#18123d]/95 to-[#0d1533]/95"
            style={{
              marginTop: "48px",
              padding: "30px 36px",
              boxShadow: "0 0 45px rgba(30, 41, 82, 0.5)",
            }}
          >
            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15">
                  <Sparkles size={24} className="text-purple-300" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white sm:text-xl">
                    Ready to launch your website with WebCraft?
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-300/85 sm:text-sm">
                    Get a custom website or e-commerce store built by our
                    engineering team.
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

export default WebCraft;