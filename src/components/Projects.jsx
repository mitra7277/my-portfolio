import { useState } from "react";
import { FaGithub, FaExternalLinkAlt, FaFolderOpen } from "react-icons/fa";
import { projects } from "../data/projects";
import useReveal from "../hooks/useReveal";

const categories = ["All", "AI/ML", "Full-Stack"];

export default function Projects() {
  const revealRef = useReveal();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative section-spacing" ref={revealRef}>
      <div className="absolute top-1/3 -right-40 w-[32rem] h-[32rem] bg-blue-500/10 rounded-full blur-3xl animate-glow" />
      <div className="absolute bottom-0 -left-40 w-[28rem] h-[28rem] bg-violet-500/10 rounded-full blur-3xl animate-glow [animation-delay:3s]" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16 reveal">
          <span className="inline-flex items-center gap-2 text-primary font-mono text-sm md:text-base tracking-widest uppercase mb-4 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {"<projects />"}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-5 tracking-tight">
            My <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-primary via-accent to-primary rounded-full mx-auto mb-8" />
          <p className="text-text-muted max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
            Projects I've built applying data, algorithms, and software
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12 reveal">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-base font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-black shadow-lg shadow-blue-500/30"
                  : "bg-slate-800/80 border border-slate-700/50 text-text-muted hover:text-white hover:border-primary/50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project, i) => (
            <article key={project.title} className={"glass-card rounded-2xl p-8 card-glow reveal reveal-delay-" + ((i % 2) + 1) + " group bg-slate-900/80 border-slate-800 backdrop-blur-md hover:-translate-y-2 transition-all duration-300"}>
              <div className="flex items-start justify-between mb-6">
                <span className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 flex items-center justify-center border border-slate-700/50 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  <FaFolderOpen className="text-primary text-2xl" />
                </span>
                <div className="flex items-center gap-3">
                  <a href={project.github} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 text-text-muted hover:text-primary hover:border-primary/50 border border-slate-700/50 hover:scale-110 hover:-translate-y-0.5 transition-all" aria-label={"View " + project.title + " on GitHub"}>
                    <FaGithub size={18} />
                  </a>
                  <a href={project.demo} target="_blank" rel="noreferrer" className="w-11 h-11 flex items-center justify-center rounded-xl bg-slate-800/80 text-text-muted hover:text-primary hover:border-primary/50 border border-slate-700/50 hover:scale-110 hover:-translate-y-0.5 transition-all" aria-label={"Open " + project.title + " demo"}>
                    <FaExternalLinkAlt size={17} />
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 mb-4">
                <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-sm font-semibold text-blue-400">
                  {project.category}
                </span>
                <span className="px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/50 text-sm text-text-muted">
                  {project.domain}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <p className="text-text-muted text-base leading-relaxed mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="tech-pill font-mono text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}