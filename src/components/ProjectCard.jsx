import { useEffect, useRef } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import ProjectVisual from "./ProjectVisual";
import { usePortfolio } from "../context/PortfolioContext";

function statusKey(status) {
  return `status${status.replace(/\s+/g, "")}`;
}

export default function ProjectCard({ project, index = 0, featured = false }) {
  const { t } = usePortfolio();
  const cardRef = useRef(null);
  const frameRef = useRef(0);

  const handlePointerMove = (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -3;
    const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 3;
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = window.requestAnimationFrame(() => {
      card.style.setProperty("--card-tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--card-tilt-y", `${rotateY.toFixed(2)}deg`);
      frameRef.current = 0;
    });
  };

  const resetTilt = () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    cardRef.current?.style.setProperty("--card-tilt-x", "0deg");
    cardRef.current?.style.setProperty("--card-tilt-y", "0deg");
  };

  useEffect(() => () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current);
  }, []);

  return (
    <article
      className={`project-card ${featured ? "project-card-featured" : ""}`}
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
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
