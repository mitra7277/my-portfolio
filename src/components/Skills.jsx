import { FaCode, FaDatabase, FaGitAlt, FaGithub, FaBrain, FaUsers, FaPuzzlePiece, FaSearch, FaLightbulb, FaPenNib, FaComments, FaLayerGroup, FaJava, FaPython } from "react-icons/fa";
import { skillCategories } from "../data/skills";
import useReveal from "../hooks/useReveal";

const iconMap = {
  code: FaCode,
  core: FaPuzzlePiece,
  database: FaDatabase,
  dev: FaLayerGroup,
  ai: FaBrain,
  professional: FaUsers,
  java: FaJava,
  python: FaPython,
  dsa: FaCode,
  puzzle: FaPuzzlePiece,
  mysql: FaDatabase,
  git: FaGitAlt,
  github: FaGithub,
  ml: FaBrain,
  brain: FaBrain,
  data: FaDatabase,
  eval: FaSearch,
  annotation: FaPenNib,
  analytical: FaLightbulb,
  detail: FaSearch,
  research: FaSearch,
  communication: FaComments,
};

function SkillIcon({ name }) {
  const Icon = iconMap[name] || FaCode;
  return <Icon className="text-primary text-xl" />;
}

export default function Skills() {
  const revealRef = useReveal();

  return (
    <section id="skills" className="relative section-spacing" ref={revealRef}>
      <div className="absolute top-0 right-0 w-[30rem] h-[30rem] bg-violet-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 -left-40 w-[24rem] h-[24rem] bg-blue-500/10 rounded-full blur-3xl animate-glow [animation-delay:2s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<skills />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto mb-8" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Skills and technologies I work with
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => (
            <div key={cat.title} className={"reveal reveal-delay-" + ((i % 3) + 1)}>
              <div className="glass-card rounded-2xl p-7 card-glow h-full bg-slate-900/60 border-slate-800 backdrop-blur-md">
                <div className="flex items-center gap-4 mb-6">
                  <span className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 flex items-center justify-center border border-slate-700/50">
                    <SkillIcon name={cat.icon} />
                  </span>
                  <h3 className="font-bold text-white text-lg">{cat.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <span key={skill.name} className="tech-pill">
                      <SkillIcon name={skill.icon} />
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}