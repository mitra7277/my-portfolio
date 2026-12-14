import { usePortfolio } from "../context/PortfolioContext";

export default function ProjectVisual({ project, wide = false }) {
  const { t } = usePortfolio();
  const screenshot = project.screenshots?.[0];
  if (screenshot) {
    return (
      <figure className={`project-visual ${wide ? "project-visual-wide" : ""}`}>
        <img src={screenshot.src} alt={screenshot.alt || project.altText} loading="lazy" decoding="async" />
        <figcaption>
          {t("actualProjectScreenshot")}
          {project.screenshots.length > 1 && ` · ${project.screenshots.length} ${t("projectViews")}`}
        </figcaption>
      </figure>
    );
  }

  const initials = project.name
    .split(/[\s–-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <figure className={`project-visual project-visual-concept ${wide ? "project-visual-wide" : ""}`}>
      <div className="concept-art" aria-hidden="true">
        <span className="concept-art-orbit" />
        <span className="concept-art-core">{initials}</span>
        <span className="concept-art-line concept-art-line-a" />
        <span className="concept-art-line concept-art-line-b" />
      </div>
      <figcaption>Concept illustration · not a product screenshot</figcaption>
    </figure>
  );
}
