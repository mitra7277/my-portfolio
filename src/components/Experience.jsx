import { experience } from "../data/career";
import { usePortfolio } from "../context/PortfolioContext";

export default function Experience() {
  const { t } = usePortfolio();

  return (
    <section className="section-block experience-section" id="experience" aria-labelledby="experience-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("experienceEyebrow")} <span className="eyebrow-number">10</span></p>
            <h2 id="experience-title">{t("experienceTitle")}</h2>
          </div>
        </div>
        <div className="experience-list">
          {experience.map((item, index) => (
            <article className="experience-item" key={`${item.company}-${item.role}`}>
              <span className="experience-index">0{index + 1}</span>
              <div>
                <p className="experience-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
                <ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
