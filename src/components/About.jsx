import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaMapMarkerAlt, FaPhone, FaQuoteLeft } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";
import useReveal from "../hooks/useReveal";

export default function About() {
  const revealRef = useReveal();

  return (
    <section id="about" className="relative section-spacing" ref={revealRef}>
      <div className="absolute top-1/4 -left-40 w-[28rem] h-[28rem] bg-blue-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 -right-40 w-[24rem] h-[24rem] bg-violet-500/10 rounded-full blur-3xl animate-glow [animation-delay:3s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<about />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto" />
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="glass-card rounded-2xl p-8 md:p-12 reveal bg-slate-900/80 border-slate-800 backdrop-blur-md">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-8">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
            </h3>

            {personalInfo.about.map((para, i) => (
              <p key={i} className="text-text-muted text-lg leading-relaxed mb-5">
                {para}
              </p>
            ))}

            {/* Quote card */}
            <div className="relative mt-8 mb-8 p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-violet-500/10 border border-blue-500/20">
              <FaQuoteLeft className="text-primary text-2xl mb-3 opacity-60" />
              <p className="text-white text-lg md:text-xl font-medium italic leading-relaxed">
                "{personalInfo.quote}"
              </p>
            </div>

            {/* Personal info grid */}
            <div className="grid sm:grid-cols-2 gap-4 mt-8 mb-8">
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-primary/40 transition-colors">
                <span className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                  <FaMapMarkerAlt className="text-primary text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Location</p>
                  <p className="text-sm text-text-muted">{personalInfo.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-primary/40 transition-colors">
                <span className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                  <FaEnvelope className="text-primary text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Email</p>
                  <p className="text-sm text-text-muted truncate">{personalInfo.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-primary/40 transition-colors">
                <span className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center shrink-0">
                  <FaPhone className="text-primary text-lg" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Phone</p>
                  <p className="text-sm text-text-muted">{personalInfo.phone}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-10">
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-card font-semibold text-base text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-[1.02] transition-all">
                <FaGithub size={20} /> GitHub
              </a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-card font-semibold text-base text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-[1.02] transition-all">
                <FaLinkedin size={20} /> LinkedIn
              </a>
              <a href={"mailto:" + personalInfo.email} className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl glass-card font-semibold text-base text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-[1.02] transition-all">
                <FaEnvelope size={18} /> Email
              </a>
              <a href={personalInfo.resumeUrl} download className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 font-semibold text-base text-black hover:shadow-2xl hover:shadow-blue-500/30 hover:-translate-y-1 hover:scale-[1.02] transition-all">
                <FaFileDownload size={18} /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}