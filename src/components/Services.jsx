import { FiArrowUpRight } from "react-icons/fi";
import { services } from "../data/services";
import { projects } from "../data/projects";
import { usePortfolio } from "../context/PortfolioContext";

export default function Services() {
  const { t } = usePortfolio();

  return (
    <section className="section-block services-section" id="services" aria-labelledby="services-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("servicesEyebrow")} <span className="eyebrow-number">03</span></p>
            <h2 id="services-title">{t("servicesTitle")}</h2>
            <p className="section-intro">{t("servicesDescription")}</p>
          </div>
          <span className="draft-badge">{t("previewDraftLabel")}</span>
        </div>
        <div className="services-grid">
          {services.map((service, index) => {
            const samples = service.projectSlugs
              .map((slug) => projects.find((project) => project.slug === slug))
              .filter(Boolean);
            return (
              <article className="service-card" key={service.titleKey}>
                <span className="service-number">0{index + 1}</span>
                <h3>{t(service.titleKey)}</h3>
                <p>{t(service.descriptionKey)}</p>
                <ul>
                  {service.deliverables.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {samples.length > 0 && (
                  <div className="service-samples">
                    <span>{t("relatedWork")}</span>
                    {samples.map((project) => (
                      <a href={`/projects/${project.slug}/`} key={project.slug}>
                        {project.name} <FiArrowUpRight aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
