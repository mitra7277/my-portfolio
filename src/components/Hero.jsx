import { FaGithub, FaLinkedin, FaEnvelope, FaFileDownload, FaArrowDown, FaCode } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

const techStack = ["AI", "Machine Learning", "LLMs", "Data Science", "Python", "Full-Stack"];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      {/* Ambient background glows */}
      <div className="absolute inset-0 grid-pattern opacity-40" />
      <div className="absolute -top-40 -left-40 w-[36rem] h-[36rem] bg-blue-500/20 rounded-full blur-3xl animate-glow" />
      <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] bg-violet-500/20 rounded-full blur-3xl animate-glow [animation-delay:2s]" />
      <div className="absolute bottom-0 left-1/4 w-[28rem] h-[28rem] bg-indigo-500/15 rounded-full blur-3xl animate-glow [animation-delay:4s]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-b from-transparent to-bg" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - text content */}
          <div className="text-center lg:text-left">
            <div className="animate-fade-up">
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full glass-card text-sm md:text-base text-text-muted mb-8">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </span>
                Open to opportunities
              </span>
            </div>

            <h1
              className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-white leading-[1.1] mb-6 animate-fade-up tracking-tight"
              style={{ animationDelay: "0.15s" }}
            >
              {personalInfo.name}
            </h1>

            <p
              className="text-2xl md:text-3xl font-bold text-text-muted mb-4 animate-fade-up"
              style={{ animationDelay: "0.3s" }}
            >
              <span className="gradient-text">{personalInfo.role}</span>
            </p>

            <p
              className="text-text-muted text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-fade-up"
              style={{ animationDelay: "0.5s" }}
            >
              {personalInfo.tagline}
            </p>

            {/* Tech stack pills */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-10 animate-fade-up"
              style={{ animationDelay: "0.55s" }}
            >
              {techStack.map((tech) => (
                <span key={tech} className="tech-pill">
                  {tech}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-10 animate-fade-up"
              style={{ animationDelay: "0.6s" }}
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-black font-bold text-lg hover:shadow-2xl hover:shadow-blue-500/30 transition-all hover:-translate-y-1 hover:scale-[1.02]"
              >
                View Projects
              </a>
              <a
                href={personalInfo.resumeUrl}
                download
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass-card font-bold text-lg text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-[1.02] transition-all"
              >
                <FaFileDownload />
                Download Resume
              </a>
            </div>

            {/* Social buttons */}
            <div
              className="flex items-center justify-center lg:justify-start gap-4 animate-fade-up"
              style={{ animationDelay: "0.7s" }}
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-text-muted hover:text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-110 transition-all"
                aria-label="GitHub"
              >
                <FaGithub size={22} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-text-muted hover:text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-110 transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={22} />
              </a>
              <a
                href={personalInfo.leetcode}
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-text-muted hover:text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-110 transition-all"
                aria-label="LeetCode"
              >
                <FaCode size={22} />
              </a>
              <a
                href={"mailto:" + personalInfo.email}
                className="w-12 h-12 flex items-center justify-center rounded-xl glass-card text-text-muted hover:text-white hover:border-blue-400/60 hover:-translate-y-1 hover:scale-110 transition-all"
                aria-label="Email"
              >
                <FaEnvelope size={22} />
              </a>
            </div>
          </div>

          {/* Right - code window */}
          <div className="hidden lg:block animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-violet-500 rounded-2xl blur-3xl opacity-20" />
              <div className="relative glass-card rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
                {/* Window header */}
                <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-800 bg-black/40">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                  <span className="ml-3 text-sm font-mono text-text-muted">
                    profile.ts
                  </span>
                </div>

                {/* Code content */}
                <div className="p-8 font-mono text-base leading-relaxed">
                  <p className="text-text-muted">
                    <span className="text-accent">const</span>{" "}
                    <span className="text-primary">developer</span> = {"{"}
                  </p>
                  <p className="pl-6 text-text">
                    name: <span className="text-emerald-400">"Mitranjan Kumar"</span>,
                  </p>
                  <p className="pl-6 text-text">
                    role:{" "}
                    <span className="text-emerald-400">
                      "AI / ML Engineer"
                    </span>,
                  </p>
                  <p className="pl-6 text-text">
                    interests: [
                    <span className="text-emerald-400">"AI"</span>,{" "}
                    <span className="text-emerald-400">"ML"</span>,{" "}
                    <span className="text-emerald-400">"LLMs"</span>,
                  </p>
                  <p className="pl-6 text-text">
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <span className="text-emerald-400">"Full-Stack"</span>],
                  </p>
                  <p className="pl-6 text-text">
                    education:{" "}
                    <span className="text-emerald-400">
                      "B.Tech CSE"
                    </span>,
                  </p>
                  <p className="pl-6 text-text">
                    currently:{" "}
                    <span className="text-emerald-400">
                      "Building with AI & Code"
                    </span>,
                  </p>
                  <p className="text-text-muted">{"};"}</p>
                  <p className="mt-4 text-text-muted">
                    <span className="text-primary">export</span>{" "}
                    <span className="text-primary">default</span> developer;
                  </p>
                  <p className="mt-4 text-text-muted">
                    <span className="text-accent">// Building production-grade solutions</span>
                  </p>
                  <p className="text-text-muted">
                    <span className="text-text">{" >"}</span>
                    <span className="animate-blink text-primary">▊</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-text-muted hover:text-primary transition-colors animate-bounce"
        aria-label="Scroll to about"
      >
        <FaArrowDown size={20} />
      </a>
    </section>
  );
}