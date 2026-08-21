import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaPaperPlane, FaFileDownload, FaMapMarkerAlt, FaPhone, FaCheckCircle } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = "aa4f4bcc-2961-4601-b008-ae0b06d8d9d2";

export default function Contact() {
  const revealRef = useReveal();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `New Portfolio Message from ${form.name}`,
          from_name: form.name,
          replyto: form.email,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: "success",
          message: "Message sent successfully!",
        });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({
          type: "error",
          message: result.message || "Failed to send message. Please try again or email me directly.",
        });
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: "Network error. Please try again or email me directly.",
      });
    } finally {
      setLoading(false);
      setTimeout(() => setStatus({ type: "", message: "" }), 5000);
    }
  };

  const inputClasses =
    "w-full rounded-xl border border-slate-700/70 bg-slate-900/50 px-4 py-3.5 text-slate-100 placeholder:text-slate-400/60 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:shadow-[0_0_28px_rgba(59,130,246,0.25)] disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <section id="contact" className="relative section-spacing" ref={revealRef}>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[48rem] h-96 bg-blue-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute top-1/4 -right-40 w-[28rem] h-[28rem] bg-violet-500/10 rounded-full blur-3xl animate-glow [animation-delay:2s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<contact />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto mb-8" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            I'm always open to learning opportunities, technical discussions, internships, projects, and collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl p-7 reveal bg-slate-900/80 border-slate-800 backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-8">Contact Info</h3>
              <div className="space-y-6">
                <a href={"mailto:" + personalInfo.email} className="flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:scale-110 border border-slate-700/50 transition-all">
                    <FaEnvelope className="text-primary text-lg" />
                  </span>
                  <div className="min-w-0 group-hover:text-primary transition-colors">
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Email</p>
                    <p className="text-base text-white truncate">{personalInfo.email}</p>
                  </div>
                </a>
                <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:scale-110 border border-slate-700/50 transition-all">
                    <FaLinkedin className="text-primary text-lg" />
                  </span>
                  <div className="min-w-0 group-hover:text-primary transition-colors">
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">LinkedIn</p>
                    <p className="text-base text-white truncate">Mitranjan Kumar</p>
                  </div>
                </a>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-4 group">
                  <span className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0 group-hover:border-primary/50 group-hover:scale-110 border border-slate-700/50 transition-all">
                    <FaGithub className="text-primary text-lg" />
                  </span>
                  <div className="min-w-0 group-hover:text-primary transition-colors">
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">GitHub</p>
                    <p className="text-base text-white truncate">mitra7277</p>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0 border border-slate-700/50">
                    <FaMapMarkerAlt className="text-primary text-lg" />
                  </span>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Location</p>
                    <p className="text-base text-white">{personalInfo.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-slate-800/80 flex items-center justify-center shrink-0 border border-slate-700/50">
                    <FaPhone className="text-primary text-lg" />
                  </span>
                  <div>
                    <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Phone</p>
                    <p className="text-base text-white">{personalInfo.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-7 reveal reveal-delay-1 bg-slate-900/80 border-slate-800 backdrop-blur-md">
              <a href={personalInfo.resumeUrl} download className="flex items-center justify-center gap-2.5 px-4 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-base font-bold text-black hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 transition-all">
                <FaFileDownload /> Download Resume
              </a>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3 reveal reveal-delay-2">
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-7 md:p-10 bg-slate-900/80 border-slate-800 backdrop-blur-md">
              <h3 className="text-2xl font-bold text-white mb-8">Send a Message</h3>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-text-muted mb-2.5">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your name" className={inputClasses} value={form.name} onChange={handleChange} disabled={loading} />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-text-muted mb-2.5">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputClasses} value={form.email} onChange={handleChange} disabled={loading} />
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-medium text-text-muted mb-2.5">Message</label>
                <textarea id="message" name="message" required rows="6" placeholder="Your message..." className={`${inputClasses} resize-none`} value={form.message} onChange={handleChange} disabled={loading} />
              </div>

              {status.message && (
                <div className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-base ${
                  status.type === "success"
                    ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                    : "bg-red-500/10 border border-red-500/30 text-red-400"
                }`}>
                  {status.type === "success" && <FaCheckCircle className="shrink-0" />}
                  {status.message}
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-10 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-black text-lg font-bold hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 hover:scale-[1.02] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
                <FaPaperPlane /> {loading ? "Sending..." : "Send Message"}
              </button>
              <p className="text-sm text-text-muted mt-4">Messages are sent directly to my email via Web3Forms.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
