import { FiArrowUpRight, FiCode, FiCpu, FiDatabase, FiLayers } from "react-icons/fi";
import { usePortfolio } from "../context/PortfolioContext";

const items = [
  { key: "capabilityWeb", icon: FiCode, number: "01" },
  { key: "capabilityAi", icon: FiCpu, number: "02" },
  { key: "capabilityData", icon: FiDatabase, number: "03" },
  { key: "capabilityProducts", icon: FiLayers, number: "04" },
];

export default function Capabilities() {
  const { t } = usePortfolio();

  return (
    <section className="capabilities-section" id="capabilities" aria-label={t("capabilitiesEyebrow")}>
      <div className="page-container">
        <div className="section-kicker-row">
          <span className="eyebrow">{t("capabilitiesEyebrow")}</span>
          <span className="mono">01 — 04 <FiArrowUpRight aria-hidden="true" /></span>
        </div>
        <div className="capabilities-grid">
          {items.map(({ key, icon: Icon, number }) => (
            <div className="capability-item" key={key}>
              <span className="capability-number">{number}</span>
              <Icon aria-hidden="true" />
              <strong>{t(key)}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
