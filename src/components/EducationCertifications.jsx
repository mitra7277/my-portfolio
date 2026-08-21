import { FaGraduationCap, FaAward, FaTrophy, FaCheckCircle } from "react-icons/fa";
import { education, certifications, achievements } from "../data/career";
import useReveal from "../hooks/useReveal";

export default function EducationCertifications() {
  const revealRef = useReveal();

  return (
    <section id="education" className="relative section-spacing" ref={revealRef}>
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-blue-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 -left-40 w-[24rem] h-[24rem] bg-violet-500/10 rounded-full blur-3xl animate-glow [animation-delay:2.5s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<education />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto" />
        </div>

        {/* Education */}
        <div className="max-w-4xl mx-auto mb-16 space-y-6">
          {education.map((edu, i) => (
            <div key={edu.degree} className={"glass-card rounded-2xl p-8 md:p-10 card-glow reveal reveal-delay-" + ((i % 2) + 1) + " bg-slate-900/80 border-slate-800 backdrop-blur-md"}>
              <div className="flex items-start gap-5">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 flex items-center justify-center shrink-0 border border-slate-700/50">
                  <FaGraduationCap className="text-primary text-2xl" />
                </span>
                <div>
                  <h3 className="text-2xl font-bold text-white">{edu.degree}</h3>
                  <p className="text-primary font-semibold mt-2 text-lg">{edu.field}</p>
                  <p className="text-text-muted text-base mt-1">{edu.school}</p>
                  <p className="text-text-muted text-sm mt-3 font-mono inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/50">
                    {edu.period}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <h3 className="text-center text-3xl font-bold text-white mb-10 reveal">
          Certifications & <span className="gradient-text">Achievements</span>
        </h3>
        <div className="grid sm:grid-cols-2 gap-6 mb-12">
          {certifications.map((cert, i) => (
            <div key={cert.title} className={"glass-card rounded-2xl p-6 card-glow reveal reveal-delay-" + ((i % 2) + 1) + " group bg-slate-900/80 border-slate-800 backdrop-blur-md"}>
              <div className="flex items-start gap-4">
                <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500/15 to-blue-500/15 flex items-center justify-center shrink-0 border border-slate-700/50 group-hover:scale-110 transition-transform duration-300">
                  <FaAward className="text-accent text-xl" />
                </span>
                <div>
                  <h4 className="text-base font-semibold text-white">{cert.title}</h4>
                  <p className="text-sm text-text-muted mt-1.5">{cert.issuer}{cert.year ? " · " + cert.year : ""}</p>
                  {cert.detail && <p className="text-sm text-primary mt-1.5">{cert.detail}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Achievements */}
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-8 reveal bg-slate-900/80 border-slate-800 backdrop-blur-md">
            <h4 className="font-bold text-white text-xl mb-6 flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 flex items-center justify-center border border-slate-700/50">
                <FaTrophy className="text-primary" />
              </span>
              Achievements
            </h4>
            <ul className="space-y-4">
              {achievements.map((a, i) => (
                <li key={i} className="flex gap-3 text-base text-text-muted leading-relaxed">
                  <FaCheckCircle className="text-primary mt-1 shrink-0" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}