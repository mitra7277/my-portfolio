import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data/projects";
import { usePortfolio } from "../context/PortfolioContext";
import useReveal from "../hooks/useReveal";
import ProjectVisual from "./ProjectVisual";

function statusKey(status) {
  return `status${status.replace(/\s+/g, "")}`;
}

export default function ProjectDetail({ project }) {
  const { t } = usePortfolio();
  const revealRef = useReveal();
  const related = projects
    .filter((item) => item.slug !== project.slug && item.category === project.category)
    .slice(0, 3);

  return (
    <article className="project-detail page-container" ref={revealRef}>
      <a className="back-link" href="/#projects"><FiArrowLeft aria-hidden="true" /> {t("backToWork")}</a>
      <header className="project-detail-header">
        <p className="eyebrow">{project.category} <span className="eyebrow-number">/ {project.date}</span></p>
        <span className={`status-pill status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}>{t(statusKey(project.status))}</span>
        <h1>{project.name}</h1>
        <p className="project-detail-lead">{project.shortDescription}</p>
        <p className="project-detail-description">{project.description}</p>
        <div className="project-detail-links">
          {project.liveUrl && <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">{t("viewLive")} <FiArrowUpRight aria-hidden="true" /></a>}
          {project.storeUrl && <a className="button button-primary" href={project.storeUrl} target="_blank" rel="noreferrer">{t("viewStore")} <FiArrowUpRight aria-hidden="true" /></a>}
          {project.githubUrl && <a className="button button-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">{t("viewSource")} <FiArrowUpRight aria-hidden="true" /></a>}
        </div>
      </header>

      <ProjectVisual project={project} wide />
      {project.screenshots?.length > 0 && (
        <div className="project-gallery">
          {project.screenshots.slice(1).map((screenshot) => (
            <figure className="project-visual" key={screenshot.src}>
              <img src={screenshot.src} alt={screenshot.alt || project.altText} loading="lazy" decoding="async" />
            </figure>
          ))}
        </div>
      )}

      <div className="project-detail-layout">
        <div className="project-case-content">
          <section>
            <p className="eyebrow">{t("projectProblem")}</p>
            <p>{project.problem}</p>
          </section>
          <section>
            <p className="eyebrow">{t("projectApproach")}</p>
            <p>{project.approach}</p>
          </section>
          <section>
            <p className="eyebrow">{t("projectFeatures")}</p>
            <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </section>
        </div>
        <aside className="project-facts">
          <div><span>{t("projectRole")}</span><strong>{project.role}</strong></div>
          <div><span>{t("projectStack")}</span><div className="tag-row">{project.stack.map((item) => <span className="tech-tag" key={item}>{item}</span>)}</div></div>
          <div><span>{t("projectSourceVisibility")}</span><strong>{project.sourceVisibility}</strong></div>
          <div><span>{t("projectCurrentScope")}</span><strong>{t(statusKey(project.status))}</strong></div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="related-projects" aria-labelledby="related-title">
          <div className="section-heading">
            <div><p className="eyebrow">{t("projectRelated")}</p><h2 id="related-title">{t("moreInCategory")}</h2></div>
          </div>
          <div className="related-links">
            {related.map((item) => <a key={item.slug} href={`/projects/${item.slug}/`}>{item.name}<FiArrowUpRight aria-hidden="true" /></a>)}
          </div>
        </section>
      )}
    </article>
  );
}
