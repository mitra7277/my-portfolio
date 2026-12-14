import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { usePortfolio } from "../context/PortfolioContext";

export default function Footer() {
  const { t } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <a className="brand footer-brand" href="/#home">
            <span className="brand-mark" aria-hidden="true">MK</span>
            <span className="brand-name">MITRANJAN <b>KUMAR</b></span>
          </a>
          <p>{t("footerNote")}</p>
          <div className="footer-links">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email"><FiArrowUpRight /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {year} {personalInfo.name}</span>
          <span>{personalInfo.location}</span>
          <a href="/#home">{t("backToTop")} ↑</a>
        </div>
      </div>
    </footer>
  );
}
