import { FaBriefcase, FaCheckCircle } from "react-icons/fa";
import { experience } from "../data/career";
import useReveal from "../hooks/useReveal";

export default function Experience() {
  const revealRef = useReveal();

  return (
    <section id="experience" className="relative section-spacing" ref={revealRef}>
      <div className="absolute top-0 -left-40 w-[28rem] h-[28rem] bg-blue-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 -right-40 w-[24rem] h-[24rem] bg-violet-500/10 rounded-full blur-3xl animate-glow [animation-delay:2.5s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<experience />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            Work & <span className="gradient-text">Internship Experience</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {experience.map((exp, i) => (
            <div key={exp.role} className={"glass-card rounded-2xl p-8 md:p-10 card-glow reveal reveal-delay-" + ((i % 2) + 1) + " bg-slate-900/80 border-slate-800 backdrop-blur-md"}>
              <div className="flex items-start gap-5 mb-6">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center shrink-0 border border-slate-700/50">
                  <FaBriefcase className="text-primary text-2xl" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                  <p className="text-primary font-semibold mt-1 text-lg">{exp.company}</p>
                  <p className="text-text-muted text-sm mt-2 font-mono inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/50">
                    {exp.period}
                  </p>
                </div>
              </div>
              <ul className="space-y-3">
                {exp.points.map((point, j) => (
                  <li key={j} className="flex gap-3 text-base text-text-muted leading-relaxed">
                    <FaCheckCircle className="text-primary mt-1 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}