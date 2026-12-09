import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Bot,
  Camera,
  Code2,
  Box,
  Gamepad2,
  Layers,
  Building2,
  ArrowRight,
  MessageSquare,
  Zap,
  ShieldCheck,
} from "lucide-react";

function Contact() {
  const containerStyle = {
    width: "100%",
    maxWidth: "1520px",
    marginLeft: "auto",
    marginRight: "auto",
    paddingLeft: "clamp(24px, 5vw, 80px)",
    paddingRight: "clamp(24px, 5vw, 80px)",
  };

  const quickHighlights = [
    { icon: Zap, label: "Under 2-Hour Response" },
    { icon: ShieldCheck, label: "Free Consultation & Quote" },
    { icon: MapPin, label: "In-Person Lahore Hub" },
  ];

  const departments = [
    {
      id: "ChatFlow",
      label: "ChatFlow · AI & Chatbots",
      icon: Bot,
      color: "text-sky-400",
    },
    {
      id: "ClickStudio",
      label: "ClickStudio · Photo & Video",
      icon: Camera,
      color: "text-pink-400",
    },
    {
      id: "WebCraft",
      label: "WebCraft · Web Development",
      icon: Code2,
      color: "text-purple-400",
    },
    {
      id: "PrintLab",
      label: "PrintLab · 3D Printing",
      icon: Box,
      color: "text-cyan-400",
    },
    {
      id: "GameZone",
      label: "GameZone · Gaming Services",
      icon: Gamepad2,
      color: "text-indigo-400",
    },
    {
      id: "Multi-Service Bundle",
      label: "Custom Multi-Service Bundle",
      icon: Layers,
      color: "text-emerald-400",
    },
  ];

  const budgetOptions = [
    "Under PKR 25,000",
    "PKR 25,000 – 75,000",
    "PKR 75,000 – 200,000",
    "PKR 200,000+",
  ];

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    clientType: "Business / Startup",
    department: "ChatFlow",
    budget: "PKR 25,000 – 75,000",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDepartmentSelect = (deptId) => {
    setFormData((prev) => ({ ...prev, department: deptId }));
  };

  const handleBudgetSelect = (budgetVal) => {
    setFormData((prev) => ({ ...prev, budget: budgetVal }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      clientType: "Business / Startup",
      department: "ChatFlow",
      budget: "PKR 25,000 – 75,000",
      message: "",
    });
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

      {/* ================= 1. CENTERED HERO HEADER ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "68px",
            paddingBottom: "52px",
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
              <MessageSquare size={15} className="text-sky-400" />
              <span className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                Connect With Our Lahore Hub
              </span>
            </div>

            {/* Heading */}
            <h1 className="w-full text-center text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Let&apos;s Build Your{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Next Project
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
              Whether you need an AI chatbot, a custom e-commerce website, a
              product shoot, a 3D-printed prototype, or a GameZone booking in
              Lahore—reach out to our specialists below.
            </p>

            {/* Centered Quick Trust Pills */}
            <div
              className="flex w-full flex-wrap items-center justify-center gap-3"
              style={{ marginTop: "32px" }}
            >
              {quickHighlights.map((item) => {
                const HighlightIcon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] text-xs font-medium text-slate-200 backdrop-blur-md"
                    style={{ padding: "8px 18px" }}
                  >
                    <HighlightIcon size={14} className="text-sky-400" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 2. CONTACT FORM & HUB DETAILS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "12px",
            paddingBottom: "108px",
          }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Hub Contact Info Cards (5 cols) */}
            <div className="flex flex-col gap-7 lg:col-span-5">
              {/* Direct Info Card */}
              <div
                className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl"
                style={{ padding: "34px" }}
              >
                {/* Top Glow Accent */}
                <div
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #38bdf8, #818cf8, transparent)",
                  }}
                />

                <div
                  className="flex items-center gap-3.5 border-b border-white/10"
                  style={{ paddingBottom: "20px" }}
                >
                  <div
                    className="flex shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#9333ea] text-lg font-black text-white shadow-lg"
                    style={{ width: "46px", height: "46px" }}
                  >
                    P
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-white">
                      PixelVerse Innovation Hub
                    </h2>
                    <p className="text-xs text-slate-400">
                      PixelVerse · Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div
                  className="flex flex-col"
                  style={{ marginTop: "24px", gap: "22px" }}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className="flex shrink-0 items-center justify-center rounded-xl border border-sky-400/35 bg-sky-500/15 text-sky-400"
                      style={{ width: "44px", height: "44px" }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Main Office &amp; Studio
                      </p>
                      <p
                        className="text-sm font-bold text-white"
                        style={{ marginTop: "3px" }}
                      >
                        Main Commercial Zone, Gulberg / Johar Town Corridor
                      </p>
                      <p
                        className="text-xs text-slate-400"
                        style={{ marginTop: "2px" }}
                      >
                        Lahore, Punjab, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      className="flex shrink-0 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-400"
                      style={{ width: "44px", height: "44px" }}
                    >
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Phone &amp; WhatsApp
                      </p>
                      <p
                        className="text-sm font-bold text-white"
                        style={{ marginTop: "3px" }}
                      >
                        +92 300 1234567
                      </p>
                      <p
                        className="text-xs text-slate-400"
                        style={{ marginTop: "2px" }}
                      >
                        Instant WhatsApp support powered by ChatFlow
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      className="flex shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-400"
                      style={{ width: "44px", height: "44px" }}
                    >
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Official Email
                      </p>
                      <p
                        className="text-sm font-bold text-white"
                        style={{ marginTop: "3px" }}
                      >
                        hello@pixelverse.pk
                      </p>
                      <p
                        className="text-xs text-slate-400"
                        style={{ marginTop: "2px" }}
                      >
                        We respond within 2 business hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div
                      className="flex shrink-0 items-center justify-center rounded-xl border border-pink-400/35 bg-pink-500/15 text-pink-400"
                      style={{ width: "44px", height: "44px" }}
                    >
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Hub Operating Hours
                      </p>
                      <p
                        className="text-sm font-bold text-white"
                        style={{ marginTop: "3px" }}
                      >
                        Mon – Sat: 10:00 AM – 10:00 PM
                      </p>
                      <p
                        className="text-xs text-slate-400"
                        style={{ marginTop: "2px" }}
                      >
                        GameZone &amp; Studio weekend sessions open till 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Student & Startup Perks Card */}
              <div
                className="relative overflow-hidden rounded-3xl border border-purple-400/30 bg-gradient-to-br from-[#13183d]/95 via-[#1c1545]/95 to-[#0b1126]/95 shadow-[0_14px_40px_rgba(0,0,0,0.45)]"
                style={{ padding: "30px" }}
              >
                <div
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #a855f7, #38bdf8, transparent)",
                  }}
                />
                <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-purple-500/25 blur-2xl" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                    <Building2 size={15} />
                    <span>Student &amp; Startup Desk</span>
                  </div>

                  <h3
                    className="text-lg font-extrabold text-white"
                    style={{ marginTop: "8px" }}
                  >
                    University FYP &amp; New Business Discounts
                  </h3>

                  <p
                    className="text-xs leading-relaxed text-slate-200/90 sm:text-sm"
                    style={{ marginTop: "10px" }}
                  >
                    Students from Lahore universities get special rates on{" "}
                    <strong className="text-cyan-300">PrintLab</strong> 3D
                    prototypes and{" "}
                    <strong className="text-indigo-300">GameZone</strong> squad
                    passes, while new startups receive launch bundle discounts.
                  </p>

                  <Link
                    to="/services"
                    className="group inline-flex items-center gap-1.5 text-xs font-bold text-sky-400 transition hover:text-sky-300 sm:text-sm"
                    style={{ marginTop: "16px" }}
                  >
                    <span>Compare all 5 divisions</span>
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Project Inquiry Form (7 cols) */}
            <div className="lg:col-span-7">
              <div
                className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-b from-[#111a38]/95 to-[#090f24]/95 shadow-[0_18px_55px_rgba(0,0,0,0.55)] backdrop-blur-xl"
                style={{ padding: "38px" }}
              >
                {/* Top Glow Accent */}
                <div
                  className="absolute left-0 right-0 top-0 h-[3px]"
                  style={{
                    background:
                      "linear-gradient(90deg, #38bdf8, #818cf8, #c084fc)",
                  }}
                />

                {submitted ? (
                  <div
                    className="flex flex-col items-center text-center"
                    style={{ paddingTop: "40px", paddingBottom: "40px" }}
                  >
                    <div
                      className="flex items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]"
                      style={{ width: "68px", height: "68px" }}
                    >
                      <CheckCircle2 size={36} />
                    </div>

                    <h2
                      className="text-2xl font-extrabold text-white sm:text-3xl"
                      style={{ marginTop: "24px" }}
                    >
                      Inquiry Received!
                    </h2>

                    <p
                      className="max-w-md text-sm leading-relaxed text-slate-300"
                      style={{ marginTop: "12px" }}
                    >
                      Thank you,{" "}
                      <strong className="text-white">{formData.fullName}</strong>
                      . Your request for{" "}
                      <strong className="text-sky-400">
                        {formData.department}
                      </strong>{" "}
                      has been routed to our Lahore team. We will contact you at{" "}
                      <strong className="text-white">{formData.email}</strong>{" "}
                      shortly.
                    </p>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition hover:-translate-y-0.5 hover:brightness-110"
                      style={{
                        marginTop: "32px",
                        padding: "13px 30px",
                        boxShadow: "0 0 26px rgba(99, 102, 241, 0.45)",
                      }}
                    >
                      <span>Send Another Message</span>
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="flex flex-col"
                    style={{ gap: "24px" }}
                  >
                    <div>
                      <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                        Project &amp; Booking Inquiry
                      </span>
                      <h2
                        className="text-2xl font-extrabold text-white sm:text-3xl"
                        style={{ marginTop: "6px" }}
                      >
                        Tell Us What You Want to Create
                      </h2>
                    </div>

                    {/* Step 1: Select Department */}
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                        style={{ marginBottom: "12px" }}
                      >
                        1. Select a PixelVerse Department
                      </label>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {departments.map((dept) => {
                          const Icon = dept.icon;
                          const isSelected = formData.department === dept.id;

                          return (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => handleDepartmentSelect(dept.id)}
                              className={`flex items-center gap-2.5 rounded-xl border text-left text-xs font-semibold transition-all duration-200 ${
                                isSelected
                                  ? "border-sky-400 bg-sky-500/20 text-white shadow-[0_0_22px_rgba(56,189,248,0.28)]"
                                  : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:bg-white/[0.08]"
                              }`}
                              style={{ padding: "13px 14px" }}
                            >
                              <Icon
                                size={17}
                                className={`shrink-0 ${dept.color}`}
                              />
                              <span className="truncate">{dept.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 2: Name & Email */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                          style={{ marginBottom: "8px" }}
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Ali Raza"
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                          style={{ marginBottom: "8px" }}
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="ali@example.com"
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>
                    </div>

                    {/* Step 3: Phone & Client Category */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                          style={{ marginBottom: "8px" }}
                        >
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+92 300 0000000"
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="clientType"
                          className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                          style={{ marginBottom: "8px" }}
                        >
                          I Am A
                        </label>
                        <select
                          id="clientType"
                          name="clientType"
                          value={formData.clientType}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                          style={{ padding: "13px 16px" }}
                        >
                          <option value="Business / Startup">
                            Business / Startup
                          </option>
                          <option value="Student / University Team">
                            Student / University Team
                          </option>
                          <option value="E-Commerce Store Owner">
                            E-Commerce Store Owner
                          </option>
                          <option value="Content Creator / Individual">
                            Content Creator / Individual
                          </option>
                          <option value="Gaming Enthusiast">
                            Gaming Enthusiast
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Step 4: Interactive Budget Pills */}
                    <div>
                      <label
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                        style={{ marginBottom: "10px" }}
                      >
                        Estimated Budget (PKR)
                      </label>
                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {budgetOptions.map((option) => {
                          const active = formData.budget === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handleBudgetSelect(option)}
                              className={`rounded-xl border text-left text-xs font-semibold transition-all duration-200 ${
                                active
                                  ? "border-purple-400 bg-purple-500/20 text-white shadow-[0_0_18px_rgba(168,85,247,0.25)]"
                                  : "border-white/15 bg-[#070b1a] text-slate-300 hover:border-white/30"
                              }`}
                              style={{ padding: "12px 15px" }}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Step 5: Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-300"
                        style={{ marginBottom: "8px" }}
                      >
                        Project Details *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your website, AI chatbot workflow, product shoot, 3D print model, or GameZone booking..."
                        className="w-full resize-none rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20"
                        style={{ padding: "14px 16px" }}
                      />
                    </div>

                    {/* Submit Button */}
                    <div>
                      <button
                        type="submit"
                        className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto"
                        style={{
                          padding: "14px 34px",
                          boxShadow: "0 0 28px rgba(99, 102, 241, 0.45)",
                        }}
                      >
                        <Send size={16} />
                        <span>Send Inquiry to PixelVerse</span>
                        <Sparkles
                          size={15}
                          className="text-purple-200 transition-transform duration-300 group-hover:rotate-12"
                        />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;
