import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiMapPin, FiMenu } from "react-icons/fi";
import { demoIndustries } from "../data/services";
import { usePortfolio } from "../context/PortfolioContext";

export default function DemoShowcase() {
  const { t } = usePortfolio();
  const [activeId, setActiveId] = useState(demoIndustries[0].id);
  const activeDemo = demoIndustries.find((demo) => demo.id === activeId) || demoIndustries[0];

  return (
    <section className="section-block demos-section" aria-labelledby="demos-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("demoEyebrow")} <span className="eyebrow-number">04</span></p>
            <h2 id="demos-title">{t("demoTitle")}</h2>
            <p className="section-intro">{t("demoDescription")}</p>
          </div>
          <span className="concept-badge">{t("demoLabel")}</span>
        </div>

        <div className="demo-selector" role="group" aria-label={t("chooseDemo")}>
          {demoIndustries.map((demo) => (
            <button
              type="button"
              key={demo.id}
              className={`demo-choice ${activeId === demo.id ? "is-active" : ""}`}
              aria-pressed={activeId === demo.id}
              onClick={() => setActiveId(demo.id)}
            >
              <span aria-hidden="true">{demo.icon}</span>
              {t(demo.labelKey)}
            </button>
          ))}
        </div>

        <div className="demo-browser" aria-label={`${t(activeDemo.labelKey)} ${t("demoLabel")}`}>
          <div className="demo-browser-bar">
            <div className="demo-window-dots" aria-hidden="true"><i /><i /><i /></div>
            <span>concept-preview.local</span>
            <span className="demo-browser-state"><FiCheck aria-hidden="true" /> {t("demoLabel")}</span>
          </div>
          <div className="demo-mock-site">
            <header className="demo-mock-nav">
              <strong>{t(activeDemo.labelKey).toUpperCase()} <span>STUDIO</span></strong>
              <div><span>About</span><span>Services</span><span>Contact</span></div>
              <button type="button" aria-label={t("mockMenu")} disabled><FiMenu /></button>
            </header>
            <div className="demo-mock-content">
              <div>
                <span className="demo-mock-eyebrow">A THOUGHTFUL DIGITAL PRESENCE</span>
                <h3>{t(activeDemo.labelKey)}<br /><em>made personal.</em></h3>
                <p>{activeDemo.focus}</p>
                <button type="button" className="demo-mock-cta" disabled>{t("mockEnquiry")} <FiArrowUpRight aria-hidden="true" /></button>
              </div>
              <div className="demo-mock-art" aria-hidden="true">
                <span className="demo-art-ring" />
                <span className="demo-art-sun" />
                <span className="demo-art-card"><FiMapPin /><b>Made for people</b><small>Responsive · clear · considered</small></span>
              </div>
            </div>
            <div className="demo-mock-footer"><span>ILLUSTRATIVE LAYOUT</span><span>NO REAL BOOKING OR PAYMENT ACTIONS</span></div>
          </div>
        </div>
        <p className="demo-disclaimer">{t("demoDisclaimer")}</p>
      </div>
    </section>
  );
}
