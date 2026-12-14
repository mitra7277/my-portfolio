import { FiArrowUpRight } from "react-icons/fi";
import { usePortfolio } from "../context/PortfolioContext";

export default function NotFound() {
  const { t } = usePortfolio();
  return (
    <section className="not-found page-container">
      <p className="eyebrow">404 / NOT FOUND</p>
      <h1>{t("notFoundTitle")}</h1>
      <p>{t("notFoundDescription")}</p>
      <a className="button button-primary" href="/">{t("backHome")} <FiArrowUpRight aria-hidden="true" /></a>
    </section>
  );
}
