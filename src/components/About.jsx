import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { usePortfolio } from "../context/PortfolioContext";

export default function About() {
  const { t } = usePortfolio();

  return (
    <section className="section-block about-section" id="about" aria-labelledby="about-title">
      <div className="page-container about-layout">
        <div className="about-heading">
          <p className="eyebrow">{t("aboutEyebrow")} <span className="eyebrow-number">08</span></p>
          <h2 id="about-title">{t("aboutTitle")}</h2>
          <a className="text-link" href={personalInfo.resumeUrl} download>
            <FiDownload aria-hidden="true" /> {t("downloadResume")}
          </a>
        </div>
        <div className="about-content">
          <p className="about-name">Hello, I’m <strong>{personalInfo.name}</strong>.</p>
          {personalInfo.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          <div className="about-facts">
            <span><FiMapPin aria-hidden="true" /> {personalInfo.location}</span>
            <span>{personalInfo.education}</span>
          </div>
          <div className="about-social-links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
