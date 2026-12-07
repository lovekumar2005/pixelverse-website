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

  const departments = [
    {
      id: "ChatFlow",
      label: "ChatFlow · AI & Chatbots",
      icon: Bot,
      color: "text-blue-400",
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

      {/* ================= 1. HERO HEADER ================= */}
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
              <MessageSquare size={15} className="text-blue-400" />
              <span className="text-xs font-medium tracking-wide text-slate-200 sm:text-sm">
                Connect With Our Lahore Hub
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[56px]">
              Let&apos;s Build Your{" "}
              <span className="bg-gradient-to-r from-[#38bdf8] via-[#818cf8] to-[#c084fc] bg-clip-text text-transparent">
                Next Project
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Whether you need an AI chatbot, a custom e-commerce website, a
              product shoot, a 3D-printed prototype, or a GameZone booking in
              Lahore—reach out to our specialists below.
            </p>
          </div>
        </div>
      </section>

      {/* ================= 2. CONTACT FORM & HUB DETAILS ================= */}
      <section className="relative z-10 w-full">
        <div
          style={{
            ...containerStyle,
            paddingTop: "8px",
            paddingBottom: "96px",
          }}
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* LEFT COLUMN: Hub Contact Info Cards (5 cols) */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {/* Direct Info Card */}
              <div
                className="rounded-3xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-xl"
                style={{
                  padding: "32px",
                  boxShadow: "0 0 45px rgba(30, 41, 82, 0.45)",
                }}
              >
                <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#9333ea] text-lg font-black text-white shadow-lg">
                    P
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">
                      PixelVerse Innovation Hub
                    </h2>
                    <p className="text-xs text-slate-400">
                      PixelVerse (Pvt.) Ltd. · Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15 text-blue-400">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Main Office &amp; Studio
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Main Commercial Zone, Gulberg / Johar Town Corridor
                      </p>
                      <p className="text-xs text-slate-400">
                        Lahore, Punjab, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-purple-400/35 bg-purple-500/15 text-purple-400">
                      <Phone size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Phone &amp; WhatsApp
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        +92 300 1234567
                      </p>
                      <p className="text-xs text-slate-400">
                        Instant WhatsApp support powered by ChatFlow
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/35 bg-cyan-500/15 text-cyan-400">
                      <Mail size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Official Email
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        hello@pixelverse.pk
                      </p>
                      <p className="text-xs text-slate-400">
                        We respond within 2 business hours
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-pink-400/35 bg-pink-500/15 text-pink-400">
                      <Clock size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Hub Operating Hours
                      </p>
                      <p className="mt-1 text-sm font-semibold text-white">
                        Mon – Sat: 10:00 AM – 10:00 PM
                      </p>
                      <p className="text-xs text-slate-400">
                        GameZone &amp; Studio weekend sessions open till 11:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Student & Startup Perks Card */}
              <div
                className="relative overflow-hidden rounded-3xl border border-purple-400/25 bg-gradient-to-br from-[#0e1533]/95 via-[#17123b]/95 to-[#0b1126]/95"
                style={{ padding: "28px" }}
              >
                <div className="pointer-events-none absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-purple-500/25 blur-2xl" />

                <div className="relative z-10">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-300">
                    <Building2 size={15} />
                    <span>Student &amp; Startup Desk</span>
                  </div>

                  <h3 className="mt-2 text-lg font-bold text-white">
                    University FYP &amp; New Business Discounts
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                    Students from Lahore universities get special rates on{" "}
                    <strong className="text-cyan-300">PrintLab</strong> 3D
                    prototypes and{" "}
                    <strong className="text-indigo-300">GameZone</strong> squad
                    passes, while new startups receive launch bundle discounts.
                  </p>

                  <Link
                    to="/services"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 transition hover:text-blue-300 sm:text-sm"
                  >
                    <span>Compare all 5 divisions</span>
                    <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Interactive Project Inquiry Form (7 cols) */}
            <div className="lg:col-span-7">
              <div
                className="rounded-3xl border border-white/10 bg-[#0b1126]/90 backdrop-blur-xl"
                style={{
                  padding: "36px",
                  boxShadow: "0 0 50px rgba(30, 41, 82, 0.45)",
                }}
              >
                {submitted ? (
                  <div className="flex flex-col items-center py-10 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                      <CheckCircle2 size={34} />
                    </div>

                    <h2 className="mt-6 text-2xl font-extrabold text-white sm:text-3xl">
                      Inquiry Received!
                    </h2>

                    <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                      Thank you,{" "}
                      <strong className="text-white">{formData.fullName}</strong>
                      . Your request for{" "}
                      <strong className="text-blue-400">
                        {formData.department}
                      </strong>{" "}
                      has been routed to our Lahore team. We will contact you at{" "}
                      <strong className="text-white">{formData.email}</strong>{" "}
                      shortly.
                    </p>

                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition hover:-translate-y-0.5"
                      style={{ padding: "12px 28px" }}
                    >
                      <span>Send Another Message</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-[2px] text-blue-400">
                        Project &amp; Booking Inquiry
                      </span>
                      <h2 className="mt-1.5 text-2xl font-extrabold text-white">
                        Tell Us What You Want to Create
                      </h2>
                    </div>

                    {/* Step 1: Select Department */}
                    <div>
                      <label className="mb-3 block text-xs font-semibold uppercase tracking-wider text-slate-300">
                        1. Select a PixelVerse Department
                      </label>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {departments.map((dept) => {
                          const Icon = dept.icon;
                          const isSelected = formData.department === dept.id;

                          return (
                            <button
                              key={dept.id}
                              type="button"
                              onClick={() => handleDepartmentSelect(dept.id)}
                              className={`flex items-center gap-2.5 rounded-xl border text-left text-xs font-semibold transition-all ${
                                isSelected
                                  ? "border-blue-400 bg-blue-500/20 text-white shadow-[0_0_20px_rgba(59,130,246,0.25)]"
                                  : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]"
                              }`}
                              style={{ padding: "12px 14px" }}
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
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>
                    </div>

                    {/* Step 3: Phone & Client Category */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400"
                          style={{ padding: "13px 16px" }}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="clientType"
                          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                        >
                          I Am A
                        </label>
                        <select
                          id="clientType"
                          name="clientType"
                          value={formData.clientType}
                          onChange={handleChange}
                          className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white outline-none transition focus:border-blue-400"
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

                    {/* Step 4: Estimated Budget */}
                    <div>
                      <label
                        htmlFor="budget"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                      >
                        Estimated Budget (PKR)
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white outline-none transition focus:border-blue-400"
                        style={{ padding: "13px 16px" }}
                      >
                        <option value="Under PKR 25,000">
                          Under PKR 25,000 (Student / Quick Task)
                        </option>
                        <option value="PKR 25,000 – 75,000">
                          PKR 25,000 – 75,000
                        </option>
                        <option value="PKR 75,000 – 200,000">
                          PKR 75,000 – 200,000
                        </option>
                        <option value="PKR 200,000+">
                          PKR 200,000+ (Enterprise / Multi-Service)
                        </option>
                      </select>
                    </div>

                    {/* Step 5: Message */}
                    <div>
                      <label
                        htmlFor="message"
                        className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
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
                        className="w-full resize-none rounded-xl border border-white/15 bg-[#070b1a] text-sm text-white placeholder-slate-500 outline-none transition focus:border-blue-400"
                        style={{ padding: "14px 16px" }}
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#3b82f6] to-[#9333ea] text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 sm:w-auto sm:self-start"
                      style={{
                        padding: "14px 32px",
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