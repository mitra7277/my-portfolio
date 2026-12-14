import { FiArrowUpRight } from "react-icons/fi";
import { featuredProjects } from "../data/projects";
import { usePortfolio } from "../context/PortfolioContext";
import ProjectCard from "./ProjectCard";

export default function FeaturedProjects() {
  const { t } = usePortfolio();
  const items = featuredProjects.slice(0, 6);

  return (
    <section className="section-block featured-section" aria-labelledby="featured-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("projectsEyebrow")} <span className="eyebrow-number">01</span></p>
            <h2 id="featured-title">{t("featuredTitle")}</h2>
          </div>
          <a className="text-link" href="/#projects">{t("allProjects")} <FiArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="featured-grid">
          {items.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} featured={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
}
