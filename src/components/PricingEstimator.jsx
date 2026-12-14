import { useMemo, useState } from "react";
import { FiCopy, FiMail } from "react-icons/fi";
import { estimateProject, formatINR } from "../data/estimate";
import { personalInfo } from "../data/portfolio";
import { usePortfolio } from "../context/PortfolioContext";

const projectTypes = ["starter", "business", "premium", "ecommerce"];
const featureOptions = [
  ["animations", "featureAnimations"],
  ["booking", "featureBooking"],
  ["payments", "featurePayments"],
  ["aiAssistant", "featureAi"],
  ["dashboard", "featureDashboard"],
  ["cms", "featureCms"],
  ["hostingSetup", "featureHosting"],
  ["maintenance", "featureMaintenance"],
];

export default function PricingEstimator() {
  const { t } = usePortfolio();
  const [projectType, setProjectType] = useState("business");
  const [pages, setPages] = useState(5);
  const [complexity, setComplexity] = useState("custom");
  const [features, setFeatures] = useState({});
  const [message, setMessage] = useState("");

  const estimate = useMemo(
    () => estimateProject({ projectType, pages, complexity, features }),
    [complexity, features, pages, projectType],
  );
  const summary = estimate.customQuote
    ? `${t("estimatorTitle")}: ${t("customScope")}`
    : `${t("estimatorTitle")}: ${formatINR(estimate.low)}–${formatINR(estimate.high)} INR. ${t("estimateDisclaimer")}`;

  const toggleFeature = (feature) => {
    setFeatures((current) => ({ ...current, [feature]: !current[feature] }));
    setMessage("");
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setMessage(t("copiedEstimate"));
    } catch (error) {
      setMessage(t("copyFailed"));
    }
  };

  const emailSummary = () => {
    const subject = encodeURIComponent(t("estimatorTitle"));
    const body = encodeURIComponent(`${summary}\n\n${t("estimateDisclaimer")}`);
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="section-block pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("pricingEyebrow")} <span className="eyebrow-number">06</span></p>
            <h2 id="pricing-title">{t("pricingTitle")}</h2>
          </div>
          <span className="draft-badge">{t("previewDraftLabel")}</span>
        </div>
        <p className="pricing-draft-note">{t("pricingDraft")}</p>

        <div className="estimator-layout">
          <div className="estimator-form">
            <div className="form-field">
              <label htmlFor="estimate-type">{t("projectType")}</label>
              <select id="estimate-type" value={projectType} onChange={(event) => setProjectType(event.target.value)}>
                {projectTypes.map((type) => <option value={type} key={type}>{t(`type${type[0].toUpperCase()}${type.slice(1)}`)}</option>)}
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="estimate-pages">{t("pageCount")}</label>
              <input id="estimate-pages" type="number" min="1" max="50" value={pages} onChange={(event) => setPages(Math.min(50, Math.max(1, Number(event.target.value) || 1)))} />
            </div>
            <fieldset className="form-field estimator-complexity">
              <legend>{t("complexity")}</legend>
              {[
                ["simple", "complexitySimple"],
                ["custom", "complexityStandard"],
                ["detailed", "complexityAdvanced"],
              ].map(([value, label]) => (
                <label key={value} className={complexity === value ? "choice-option is-selected" : "choice-option"}>
                  <input type="radio" name="complexity" value={value} checked={complexity === value} onChange={() => setComplexity(value)} />
                  <span>{t(label)}</span>
                </label>
              ))}
            </fieldset>
            <fieldset className="form-field estimator-features">
              <legend>{t("optionalFeatures")}</legend>
              {featureOptions.map(([feature, label]) => (
                <label className="check-option" key={feature}>
                  <input type="checkbox" checked={Boolean(features[feature])} onChange={() => toggleFeature(feature)} />
                  <span>{t(label)}</span>
                </label>
              ))}
            </fieldset>
          </div>

          <aside className="estimate-result" aria-live="polite">
            <span className="estimate-label">{t("estimateRange")}</span>
            <strong className="estimate-value">
              {estimate.customQuote ? t("customScope") : `${formatINR(estimate.low)} – ${formatINR(estimate.high)}`}
            </strong>
            <p>{t("estimateDisclaimer")}</p>
            {estimate.maintenanceQuotedSeparately && <p className="maintenance-note">{t("maintenanceSeparate")}</p>}
            <div className="estimate-actions">
              <button type="button" className="button button-secondary" onClick={copySummary}><FiCopy aria-hidden="true" />{t("copyEstimate")}</button>
              <button type="button" className="button button-primary" onClick={emailSummary}><FiMail aria-hidden="true" />{t("emailEstimate")}</button>
            </div>
            {message && <p className="form-feedback" role="status">{message}</p>}
          </aside>
        </div>
      </div>
    </section>
  );
}
