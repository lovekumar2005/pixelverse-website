import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Home,
  User,
  Layers,
  ShieldCheck,
  Mail,
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "About", path: "/about", icon: User },
    { name: "Services", path: "/services", icon: Layers },
    { name: "Why Choose Us", path: "/why-choose-us", icon: ShieldCheck },
    { name: "Contact", path: "/contact", icon: Mail },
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
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.08] bg-[#050816]/85 backdrop-blur-xl">
      <div
        className="flex items-center justify-between"
        style={{
          ...containerStyle,
          height: "84px",
        }}
      >
        {/* ================= BRAND LOGO ================= */}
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
            <span className="text-lg font-extrabold leading-none tracking-tight text-white sm:text-xl">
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

        {/* ================= DESKTOP NAVIGATION ================= */}
        <nav className="hidden items-center gap-2 lg:flex xl:gap-3">
          {navLinks.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group relative inline-flex items-center gap-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "border border-blue-400/35 bg-blue-500/10 text-white shadow-[0_0_20px_rgba(59,130,246,0.18)]"
                      : "border border-transparent text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`
                }
                style={{ padding: "9px 15px" }}
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      size={16}
                      className={`transition-colors ${
                        isActive
                          ? "text-blue-400"
                          : "text-slate-400 group-hover:text-blue-300"
                      }`}
                    />
                    <span>{item.name}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* ================= DESKTOP CTA + MOBILE TOGGLE ================= */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="group hidden items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 sm:inline-flex"
            style={{
              padding: "11px 22px",
              boxShadow: "0 0 25px rgba(99, 102, 241, 0.45)",
            }}
          >
            <span>Get Started</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-200 transition hover:border-purple-400/50 hover:text-white lg:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE DROPDOWN MENU ================= */}
      {mobileOpen && (
        <div
          className="border-t border-white/10 bg-[#070c20]/95 backdrop-blur-2xl lg:hidden"
          style={{
            ...containerStyle,
            paddingTop: "16px",
            paddingBottom: "24px",
          }}
        >
          <div className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? "border border-blue-400/35 bg-blue-500/15 text-white"
                        : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
                    }`
                  }
                  style={{ padding: "12px 16px" }}
                >
                  <Icon size={17} className="text-blue-400" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}

            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white"
              style={{
                padding: "13px 24px",
                boxShadow: "0 0 24px rgba(99, 102, 241, 0.4)",
              }}
            >
              <span>Get Started</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;