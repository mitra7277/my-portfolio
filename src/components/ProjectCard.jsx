import { FiArrowUpRight } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual";
import { usePortfolio } from "../context/PortfolioContext";

function statusKey(status) {
  return `status${status.replace(/\s+/g, "")}`;
}

export default function ProjectCard({ project, index = 0, featured = false }) {
  const { t } = usePortfolio();

  return (
    <article className={`project-card ${featured ? "project-card-featured" : ""}`}>
      <a className="project-card-main" href={`/projects/${project.slug}/`}>
        <ProjectVisual project={project} wide={featured} />
        <div className="project-card-content">
          <div className="project-card-meta">
            <span className="project-index">/{String(index + 1).padStart(2, "0")}</span>
            <span className={`status-pill status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}>
              {t(statusKey(project.status))}
            </span>
          </div>
          <div className="project-card-title-row">
            <div>
              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
            </div>
            <span className="project-arrow" aria-hidden="true"><FiArrowUpRight /></span>
          </div>
          <p>{project.shortDescription}</p>
          <div className="tag-row" aria-label="Technology stack">
            {project.stack.slice(0, 4).map((tag) => <span className="tech-tag" key={tag}>{tag}</span>)}
          </div>
        </div>
      </a>
      <div className="project-card-links">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            {t("viewLive")} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
        {project.storeUrl && (
          <a href={project.storeUrl} target="_blank" rel="noreferrer">
            {t("viewStore")} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            {t("viewSource")} <FiArrowUpRight aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
