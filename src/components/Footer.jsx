import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Zap,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Why Choose Us", path: "/why-choose-us" },
    { name: "Contact", path: "/contact" },
  ];

  const servicesList = [
    { name: "AI Automation", path: "/services" },
    { name: "Web Development", path: "/services" },
    { name: "Photography", path: "/services" },
    { name: "3D Printing", path: "/services" },
    { name: "Gaming & Creative Tech", path: "/services" },
  ];

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://instagram.com",
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-[18px] w-[18px]">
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
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-24 left-[15%] h-[320px] w-[420px] rounded-full bg-blue-600/15 blur-[130px]" />
        <div className="absolute -bottom-24 right-[15%] h-[320px] w-[420px] rounded-full bg-purple-600/15 blur-[130px]" />
      </div>

      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div
        className="relative z-10"
        style={{
          ...containerStyle,
          paddingTop: "68px",
          paddingBottom: "36px",
        }}
      >
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          
          {/* COLUMN 1: BRAND & ABOUT */}
          <div className="flex flex-col items-start lg:col-span-4">
            <Link to="/" className="group flex items-center gap-3.5">
              <div
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] via-[#6366f1] to-[#9333ea] transition-transform duration-300 group-hover:scale-105"
                style={{
                  boxShadow: "0 0 24px rgba(99, 102, 241, 0.45)",
                }}
              >
                <span className="text-xl font-black tracking-tight text-white">
                  P
                </span>
              </div>

              <div className="flex flex-col">
                <span className="text-xl font-extrabold leading-none tracking-tight text-white">
                  Pixel
                  <span className="bg-gradient-to-r from-[#38bdf8] to-[#a855f7] bg-clip-text text-transparent">
                    Verse
                  </span>
                </span>
                <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[2.5px] text-slate-400">
                  Technology &amp; Innovation
                </span>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Bringing technology and creativity together to build your digital
              future — from intelligent AI automation and modern websites to
              photography, 3D printing, and gaming.
            </p>

            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-400/50 hover:bg-blue-500/10 hover:text-white"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>

          {/* COLUMN 2: QUICK LINKS */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors duration-200 hover:text-blue-400"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: SERVICES */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Our Services
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {servicesList.map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors duration-200 hover:text-purple-400"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-blue-500/60 transition-colors group-hover:bg-purple-400" />
                    <span>{service.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 4: GET IN TOUCH */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Get In Touch
            </h3>

            <ul className="mt-5 flex flex-col gap-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-blue-400/25 bg-blue-500/10 text-blue-400">
                  <Mail size={15} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email Us</p>
                  <a
                    href="mailto:hello@pixelverse.studio"
                    className="font-medium text-slate-200 transition hover:text-blue-400"
                  >
                    hello@pixelverse.studio
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-purple-400/25 bg-purple-500/10 text-purple-400">
                  <Phone size={15} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Call / WhatsApp</p>
                  <a
                    href="tel:+1234567890"
                    className="font-medium text-slate-200 transition hover:text-purple-400"
                  >
                    +1 (234) 567-890
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/25 bg-cyan-500/10 text-cyan-400">
                  <MapPin size={15} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Location</p>
                  <p className="font-medium text-slate-200">
                    Creative Tech Hub · Worldwide
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row">
          <p>
            © {currentYear}{" "}
            <span className="font-semibold text-white">PixelVerse</span>. All
            rights reserved.
          </p>

          <div className="flex items-center gap-2 text-slate-400">
            <Zap size={14} className="fill-yellow-400 text-yellow-400" />
            <span>Technology · Creativity · Innovation</span>
          </div>

          <div className="flex items-center gap-6">
            <Link to="/privacy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;