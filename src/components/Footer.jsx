import { FaGithub, FaLinkedin, FaEnvelope, FaHeart, FaArrowUp, FaCode } from "react-icons/fa";
import { personalInfo } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-800 bg-slate-950/50">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-40 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-5 md:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-500 flex items-center justify-center text-black text-xs font-mono">
                {"</>"}
              </span>
              <p className="font-bold text-white text-xl">{personalInfo.name}</p>
            </div>
            <p className="text-base text-text-muted">{personalInfo.role}</p>
          </div>

          <div className="flex items-center gap-3">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700/50 text-text-muted hover:text-primary hover:border-primary/50 hover:scale-110 hover:-translate-y-1 transition-all" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700/50 text-text-muted hover:text-primary hover:border-primary/50 hover:scale-110 hover:-translate-y-1 transition-all" aria-label="LinkedIn">
              <FaLinkedin size={20} />
            </a>
            <a href={personalInfo.leetcode} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700/50 text-text-muted hover:text-primary hover:border-primary/50 hover:scale-110 hover:-translate-y-1 transition-all" aria-label="LeetCode">
              <FaCode size={20} />
            </a>
            <a href={"mailto:" + personalInfo.email} className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 border border-slate-700/50 text-text-muted hover:text-primary hover:border-primary/50 hover:scale-110 hover:-translate-y-1 transition-all" aria-label="Email">
              <FaEnvelope size={20} />
            </a>
            <a href="#home" className="w-11 h-11 flex items-center justify-center rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 text-black hover:shadow-lg hover:shadow-blue-500/30 hover:scale-110 hover:-translate-y-1 transition-all" aria-label="Back to top">
              <FaArrowUp size={18} />
            </a>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 text-center">
          <p className="text-base text-text-muted">
            © {year} {personalInfo.name}. Built with <FaHeart className="inline text-primary" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}