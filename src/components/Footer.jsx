import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Zap,
  Send,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 4000);
  };

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Why Choose Us", path: "/why-choose-us" },
    { name: "Contact", path: "/contact" },
  ];

  const servicesList = [
    { name: "AI Automation", tag: "ChatFlow", path: "/services" },
    { name: "Web Development", tag: "WebCraft", path: "/services" },
    { name: "Photography", tag: "ClickStudio", path: "/services" },
    { name: "3D Printing", tag: "PrintLab", path: "/services" },
    { name: "Gaming & Interactive", tag: "GameZone", path: "/services" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      svg: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px]"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      svg: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px]"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
    },
    {
      name: "Twitter / X",
      href: "https://x.com",
      svg: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[16px] w-[16px]">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      name: "GitHub",
      href: "https://github.com",
      svg: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px]"
        >
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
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
    <footer className="relative w-full overflow-hidden border-t border-white/10 bg-[#040713] text-white">
      {/* Ambient Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/2 h-[260px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/15 blur-[130px]" />
        <div className="absolute -bottom-24 left-[12%] h-[320px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -bottom-24 right-[12%] h-[320px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]" />
      </div>

      {/* Top Gradient Accent Hairline */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent opacity-70" />

      <div
        className="relative z-10"
        style={{
          ...containerStyle,
          paddingTop: "64px",
          paddingBottom: "40px",
        }}
      >
        {/* ================= TOP NEWSLETTER / INSIGHTS BAR ================= */}
        <div
          className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-r from-[#0c132c]/95 via-[#131538]/95 to-[#0c132c]/95 backdrop-blur-xl"
          style={{
            padding: "28px 34px",
            marginBottom: "56px",
            boxShadow: "0 12px 40px rgba(0, 0, 0, 0.45)",
          }}
        >
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4 sm:items-center">
              <div
                className="flex shrink-0 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-300"
                style={{ width: "48px", height: "48px" }}
              >
                <Sparkles size={22} />
              </div>
              <div>
                <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Stay Ahead in AI, Web &amp; Digital Design
                </h3>
                <p
                  className="text-xs text-slate-300 sm:text-sm"
                  style={{ marginTop: "4px" }}
                >
                  Subscribe for automation tips, product launches, and creative
                  tech updates from PixelVerse.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email..."
                className="w-full rounded-full border border-white/15 bg-[#060b1d] text-sm text-white placeholder-slate-400 outline-none transition focus:border-sky-400 sm:w-72"
                style={{ padding: "12px 20px" }}
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110"
                style={{
                  padding: "12px 24px",
                  boxShadow: "0 0 24px rgba(99, 102, 241, 0.4)",
                }}
              >
                {subscribed ? (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send size={15} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* ================= MAIN 4-COLUMN FOOTER GRID ================= */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* COLUMN 1: BRAND & SOCIALS (4 cols) */}
          <div className="flex flex-col items-start lg:col-span-4">
            <Link to="/" className="group flex items-center gap-3.5">
              <div
                className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] via-[#6366f1] to-[#9333ea] transition-transform duration-300 group-hover:scale-105"
                style={{
                  width: "46px",
                  height: "46px",
                  boxShadow: "0 0 26px rgba(99, 102, 241, 0.5)",
                }}
              >
                <span className="text-xl font-black tracking-tight text-white">
                  P
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-2xl font-extrabold leading-none tracking-tight text-white">
                  Pixel
                  <span className="bg-gradient-to-r from-[#38bdf8] to-[#a855f7] bg-clip-text text-transparent">
                    Verse
                  </span>
                </span>
                <span
                  className="text-[10px] font-semibold uppercase tracking-[2.5px] text-slate-400"
                  style={{ marginTop: "6px" }}
                >
                  Technology &amp; Innovation Hub
                </span>
              </div>
            </Link>

            <p
              className="max-w-sm text-sm leading-relaxed text-slate-300/85"
              style={{ marginTop: "20px" }}
            >
              Bringing technology and creativity together to build your digital
              future — from intelligent AI automation and modern websites to
              photography, 3D printing, and gaming.
            </p>

            {/* Social Icons */}
            <div
              className="flex items-center gap-3"
              style={{ marginTop: "26px" }}
            >
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-sky-400/60 hover:bg-sky-500/15 hover:text-white hover:shadow-[0_6px_20px_rgba(56,189,248,0.25)]"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold uppercase tracking-[2px] text-white">
              Quick Links
            </h3>
            <div
              className="h-[2px] w-8 rounded-full bg-gradient-to-r from-sky-400 to-purple-500"
              style={{ marginTop: "10px", marginBottom: "22px" }}
            />

            <ul className="flex flex-col" style={{ gap: "14px" }}>
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-sky-400"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      className="text-sky-400 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: OUR DIVISIONS & SERVICES (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[2px] text-white">
              Our Divisions
            </h3>
            <div
              className="h-[2px] w-8 rounded-full bg-gradient-to-r from-purple-400 to-pink-500"
              style={{ marginTop: "10px", marginBottom: "22px" }}
            />

            <ul className="flex flex-col" style={{ gap: "14px" }}>
              {servicesList.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="group flex items-center justify-between rounded-lg border border-transparent text-sm text-slate-300 transition-all duration-200 hover:border-white/10 hover:bg-white/[0.03] hover:text-white"
                    style={{ padding: "4px 8px", marginLeft: "-8px" }}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-400 transition-transform group-hover:scale-125 group-hover:bg-purple-400" />
                      <span className="font-medium">{service.name}</span>
                    </span>
                    <span
                      className="rounded-md border border-white/10 bg-white/[0.04] text-[10px] font-semibold text-slate-400 transition group-hover:border-purple-400/40 group-hover:text-purple-300"
                      style={{ padding: "2px 8px" }}
                    >
                      {service.tag}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: GET IN TOUCH CARDS (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold uppercase tracking-[2px] text-white">
              Get In Touch
            </h3>
            <div
              className="h-[2px] w-8 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
              style={{ marginTop: "10px", marginBottom: "22px" }}
            />

            <div className="flex flex-col" style={{ gap: "14px" }}>
              {/* Email Card */}
              <a
                href="mailto:hello@pixelverse.studio"
                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-sky-400/40 hover:bg-white/[0.06]"
                style={{ padding: "12px 14px" }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-sky-400/30 bg-sky-500/15 text-sky-400 transition-transform group-hover:scale-105">
                  <Mail size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">
                    Email Us
                  </p>
                  <p className="truncate text-sm font-semibold text-white group-hover:text-sky-300">
                    hello@pixelverse.studio
                  </p>
                </div>
              </a>

              {/* Phone Card */}
              <a
                href="tel:+923001234567"
                className="group flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 hover:border-purple-400/40 hover:bg-white/[0.06]"
                style={{ padding: "12px 14px" }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/15 text-purple-400 transition-transform group-hover:scale-105">
                  <Phone size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">
                    Call / WhatsApp
                  </p>
                  <p className="truncate text-sm font-semibold text-white group-hover:text-purple-300">
                    +92 300 1234567
                  </p>
                </div>
              </a>

              {/* Location Card */}
              <div
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03]"
                style={{ padding: "12px 14px" }}
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-400">
                  <MapPin size={16} />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-slate-400">
                    Headquarters
                  </p>
                  <p className="truncate text-sm font-semibold text-white">
                    Lahore, Pakistan · Worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM COPYRIGHT & LEGAL BAR ================= */}
        <div
          className="flex flex-col items-center justify-between gap-4 border-t border-white/10 text-xs text-slate-400 sm:flex-row"
          style={{
            marginTop: "56px",
            paddingTop: "28px",
          }}
        >
          <p>
            © {currentYear}{" "}
            <span className="font-bold text-white">PixelVerse</span>. All rights
            reserved.
          </p>

          <div
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] text-slate-300"
            style={{ padding: "6px 16px" }}
          >
            <Zap size={13} className="fill-yellow-400 text-yellow-400" />
            <span className="font-medium">
              Technology · Creativity · Innovation
            </span>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="font-medium transition-colors hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="font-medium transition-colors hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
