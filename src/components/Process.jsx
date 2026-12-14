import { FiArrowUpRight } from "react-icons/fi";
import { usePortfolio } from "../context/PortfolioContext";

const steps = [
  ["processDiscovery", "processDiscoveryText"],
  ["processDesign", "processDesignText"],
  ["processBuild", "processBuildText"],
  ["processTest", "processTestText"],
  ["processLaunch", "processLaunchText"],
  ["processSupport", "processSupportText"],
];

export default function Process() {
  const { t } = usePortfolio();

  return (
    <section className="section-block process-section" id="process" aria-labelledby="process-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("processEyebrow")} <span className="eyebrow-number">05</span></p>
            <h2 id="process-title">{t("processTitle")}</h2>
          </div>
          <FiArrowUpRight className="section-mark" aria-hidden="true" />
        </div>
        <ol className="process-grid">
          {steps.map(([title, description], index) => (
            <li className="process-step" key={title}>
              <span className="process-index">0{index + 1}</span>
              <h3>{t(title)}</h3>
              <p>{t(description)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
