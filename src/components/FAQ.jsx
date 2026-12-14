import { usePortfolio } from "../context/PortfolioContext";

const items = [
  ["faqTimelineQ", "faqTimelineA"],
  ["faqCostsQ", "faqCostsA"],
  ["faqOwnershipQ", "faqOwnershipA"],
  ["faqClientsQ", "faqClientsA"],
  ["faqPaymentsQ", "faqPaymentsA"],
];

export default function FAQ() {
  const { t } = usePortfolio();

  return (
    <section className="section-block faq-section" id="faq" aria-labelledby="faq-title">
      <div className="page-container faq-layout">
        <div className="faq-heading">
          <p className="eyebrow">{t("faqEyebrow")} <span className="eyebrow-number">07</span></p>
          <h2 id="faq-title">{t("faqTitle")}</h2>
        </div>
        <div className="faq-list">
          {items.map(([question, answer]) => (
            <details className="faq-item" key={question}>
              <summary>{t(question)}<span aria-hidden="true">+</span></summary>
              <p>{t(answer)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
