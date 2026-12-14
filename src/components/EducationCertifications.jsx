import { achievements, certifications, education } from "../data/career";
import { usePortfolio } from "../context/PortfolioContext";

export default function EducationCertifications() {
  const { t } = usePortfolio();

  return (
    <section className="section-block education-section" id="education" aria-labelledby="education-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("educationEyebrow")} <span className="eyebrow-number">11</span></p>
            <h2 id="education-title">{t("educationTitle")}</h2>
            <p className="section-intro">{t("educationDescription")}</p>
          </div>
        </div>

        <div className="education-layout">
          <div className="education-records">
            {education.map((item, index) => (
              <article className="education-record" key={item.degree}>
                <span className="record-index">0{index + 1}</span>
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.field}</p>
                  <span>{item.school} <i aria-hidden="true">·</i> {item.period}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="education-side">
            <div className="certification-panel">
              <h3>{t("certificationsTitle")}</h3>
              {certifications.map((cert) => (
                <article className="certification-item" key={cert.title}>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}{cert.year ? ` · ${cert.year}` : ""}</p>
                  {cert.detail && <span>{cert.detail}</span>}
                </article>
              ))}
            </div>
            <div className="achievement-panel">
              <h3>{t("achievementsTitle")}</h3>
              <ul>{achievements.map((achievement) => <li key={achievement}>{achievement}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
