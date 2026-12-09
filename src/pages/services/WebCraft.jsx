import { Link } from "react-router-dom";
import {
  Code2,
  Globe,
  ShoppingCart,
  Laptop,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  PackageCheck,
  Users,
  Sparkles,
  Bot,
  Camera,
  Box,
  Gamepad2,
  Gauge,
  Smartphone,
  ShieldCheck,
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

  const quickHighlights = [
    { icon: Gauge, label: "99+ Speed & Core Web Vitals" },
    { icon: Smartphone, label: "100% Mobile-First Responsive" },
    { icon: ShieldCheck, label: "SEO & SSL Ready" },
  ];

  const capabilities = [
    {
      step: "01",
      icon: Globe,
      name: "Business & Corporate Websites",
      detail:
        "Custom multi-page websites built to establish brand authority, showcase services, and generate inbound client inquiries.",
    },
    {
      step: "02",
      icon: ShoppingCart,
      name: "E-Commerce Websites",
      detail:
        "Complete online storefronts with product catalogs, cart & checkout flows, payment integrations, and order dashboards.",
    },
    {
      step: "03",
      icon: Laptop,
      name: "Modern Front-End Development",
      detail:
        "Interactive, lightning-fast interfaces built with React, Tailwind CSS, and modern web standards across all screen sizes.",
    },
    {
      step: "04",
      icon: RefreshCw,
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
    "Startups & New Ventures",
    "E-Commerce Retailers",
    "Service Companies & Agencies",
    "Brands Redesigning Outdated Sites",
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
      title: "Photography & Video",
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
      {/* ================= AMBIENT BACKGROUND ================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-20 h-[500px] w-[500px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute -right-20 top-0 h-[620px] w-[620px] rounded-full bg-indigo-600/20 blur-[150px]" />
        <div className="absolute bottom-[10%] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[150px]" />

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
            paddingBottom: "68px",
          }}
        >
          {/* Back Link */}
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] text-xs font-medium text-slate-300 transition hover:border-purple-400/40 hover:text-white"
            style={{ padding: "8px 16px" }}
          >
            <ArrowLeft size={14} />
            <span>Back to All Services</span>
          </Link>

          <div
            className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12"
            style={{ marginTop: "32px" }}
          >
            {/* Left Column: Title & Summary */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3">
                <div
                  className="flex shrink-0 items-center justify-center rounded-2xl border"
                  style={{
                    width: "48px",
                    height: "48px",
                    backgroundColor: "rgba(168, 85, 247, 0.16)",
                    borderColor: "rgba(192, 132, 252, 0.45)",
                  }}
                >
                  <Code2 size={24} className="text-purple-400" />
                </div>

                <span
                  className="rounded-full border border-purple-400/35 bg-purple-500/10 text-xs font-bold uppercase tracking-widest text-purple-300"
                  style={{ padding: "6px 16px" }}
                >
                  PixelVerse · WebCraft
                </span>
              </div>

              <h1
                className="text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
                style={{ marginTop: "24px" }}
              >
                Modern Website{" "}
                <span className="bg-gradient-to-r from-[#818cf8] via-[#a78bfa] to-[#c084fc] bg-clip-text text-transparent">
                  Development
                </span>
              </h1>

              <p
                className="text-base font-semibold text-purple-400 sm:text-lg"
                style={{ marginTop: "14px" }}
              >
                Modern, fast, and responsive web solutions engineered to convert.
              </p>

              <p
                className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8"
                style={{ marginTop: "16px" }}
              >
                WebCraft designs and builds high-performance websites and online
                stores tailored to your brand identity—combining clean modern
                UI, mobile responsiveness, SEO readiness, and reliable ongoing
                support.
              </p>

              {/* CTA & Quick Trust Pills */}
              <div
                className="flex flex-wrap items-center gap-4"
                style={{ marginTop: "32px" }}
              >
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                  style={{
                    padding: "14px 28px",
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

              <div
                className="flex flex-wrap items-center gap-3"
                style={{ marginTop: "28px" }}
              >
                {quickHighlights.map((item) => {
                  const HighlightIcon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-300"
                      style={{ padding: "7px 14px" }}
                    >
                      <HighlightIcon size={14} className="text-purple-400" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Clean Deliverables Glass Card */}
            <div className="lg:col-span-5">
              <div
                className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-gradient-to-b from-[#131438]/95 to-[#090f24]/95 backdrop-blur-xl"
                style={{
                  padding: "32px",
                  boxShadow: "0 18px 50px rgba(15, 23, 42, 0.75)",
                }}
              >
                {/* Top Glow Bar */}
                <div
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #818cf8, #c084fc, transparent)",
                  }}
                />

                <div
                  className="flex items-center gap-3 border-b border-white/10"
                  style={{ paddingBottom: "18px" }}
                >
                  <div
                    className="flex shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15"
                    style={{ width: "40px", height: "40px" }}
                  >
                    <PackageCheck size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-white">
                      What You Receive
                    </h2>
                    <p className="text-xs text-slate-400">
                      Included in every web build
                    </p>
                  </div>
                </div>

                <ul
                  className="flex flex-col"
                  style={{ marginTop: "22px", gap: "14px" }}
                >
                  {deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm font-medium text-slate-200"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-purple-400"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div
                  className="border-t border-white/10"
                  style={{ marginTop: "26px", paddingTop: "20px" }}
                >
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <Users size={14} className="text-purple-400" />
                    <span>Ideal For</span>
                  </div>

                  <div
                    className="flex flex-wrap gap-2"
                    style={{ marginTop: "12px" }}
                  >
                    {idealFor.map((audience) => (
                      <span
                        key={audience}
                        className="rounded-full border border-white/15 bg-white/[0.05] text-xs font-medium text-slate-200"
                        style={{ padding: "6px 13px" }}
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

      {/* ================= CAPABILITIES GRID ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "96px",
          }}
        >
          <div style={{ marginBottom: "32px" }}>
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400">
              Engineering &amp; Design
            </span>
            <h2
              className="text-2xl font-extrabold text-white sm:text-3xl"
              style={{ marginTop: "6px" }}
            >
              Key WebCraft Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {capabilities.map((item) => {
              const CapIcon = item.icon;
              return (
                <div
                  key={item.name}
                  className="group relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#131438]/90 to-[#090f24]/95 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50"
                  style={{ padding: "30px" }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="flex items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/15 transition-transform duration-300 group-hover:scale-105"
                      style={{ width: "46px", height: "46px" }}
                    >
                      <CapIcon size={22} className="text-purple-400" />
                    </div>

                    <span
                      className="rounded-lg border border-purple-400/25 bg-purple-500/10 text-xs font-bold text-purple-300"
                      style={{ padding: "4px 10px" }}
                    >
                      {item.step}
                    </span>
                  </div>

                  <h3
                    className="text-lg font-extrabold text-white sm:text-xl"
                    style={{ marginTop: "20px" }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed text-slate-300"
                    style={{ marginTop: "10px" }}
                  >
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* ================= OTHER DIVISIONS ================= */}
          <div
            className="border-t border-white/10"
            style={{ marginTop: "72px", paddingTop: "48px" }}
          >
            <h3 className="text-xl font-extrabold text-white">
              Explore Other PixelVerse Divisions
            </h3>

            <div
              className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
              style={{ marginTop: "24px" }}
            >
              {otherServices.map((other) => {
                const OtherIcon = other.icon;
                return (
                  <Link
                    key={other.brand}
                    to={other.path}
                    className="group flex items-center justify-between rounded-2xl border border-white/15 bg-[#0b1126]/90 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/50"
                    style={{ padding: "18px 20px" }}
                  >
                    <div className="flex items-center gap-3.5">
                      <div
                        className="flex shrink-0 items-center justify-center rounded-xl border"
                        style={{
                          width: "42px",
                          height: "42px",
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

                    <ArrowUpRight
                      size={17}
                      className="text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </Link>
                );
              })}
            </div>
          </div>

          {/* ================= BOTTOM CTA BANNER ================= */}
          <div
            className="relative overflow-hidden rounded-2xl border border-purple-400/30 bg-gradient-to-r from-[#12153d] via-[#1c1447] to-[#12153d]"
            style={{
              marginTop: "56px",
              padding: "32px 38px",
              boxShadow: "0 14px 45px rgba(15, 23, 42, 0.65)",
            }}
          >
            <div className="pointer-events-none absolute -left-10 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -right-10 top-1/2 h-32 w-32 -translate-y-1/2 rounded-full bg-purple-500/20 blur-3xl" />

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div
                  className="flex shrink-0 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/15"
                  style={{ width: "50px", height: "50px" }}
                >
                  <Sparkles size={24} className="text-purple-300" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white sm:text-xl">
                    Ready to launch your website with WebCraft?
                  </h3>
                  <p
                    className="text-xs text-slate-300 sm:text-sm"
                    style={{ marginTop: "4px" }}
                  >
                    Get a custom website or e-commerce store built by our
                    engineering team.
                  </p>
                </div>
              </div>

              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-xs font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:text-sm"
                style={{
                  padding: "14px 28px",
                  boxShadow: "0 0 26px rgba(99, 102, 241, 0.45)",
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
