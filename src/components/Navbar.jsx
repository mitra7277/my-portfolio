import { useEffect, useRef, useState } from "react";
import {
  FiArrowDownRight,
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiSun,
  FiX,
} from "react-icons/fi";
import { navLinks } from "../data/portfolio";
import { projectCategories, projects } from "../data/projects";
import { usePortfolio, useTheme } from "../context/PortfolioContext";

const serviceLinks = [
  "Responsive websites",
  "Website redesign",
  "E-commerce",
  "AI assistant integration",
  "Business automation",
  "Custom applications",
  "UI/UX design",
  "Maintenance planning",
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t, commercialPreview } = usePortfolio();
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState(window.location.hash || "#home");
  const navRef = useRef(null);
  const workButtonRef = useRef(null);
  const servicesButtonRef = useRef(null);
  const mobileButtonRef = useRef(null);

  const visibleNavLinks = navLinks.filter((link) => !link.commercial || commercialPreview);
  const featured = projects.find((project) => project.slug === "bizagent-ai");

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        const wasMobileOpen = mobileOpen;
        const previousMenu = openMenu;
        setOpenMenu(null);
        setMobileOpen(false);
        if (wasMobileOpen) mobileButtonRef.current?.focus();
        else if (previousMenu === "services") servicesButtonRef.current?.focus();
        else if (previousMenu) workButtonRef.current?.focus();
      }
    };

    window.addEventListener("hashchange", updateHash);
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("hashchange", updateHash);
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen, openMenu]);

  useEffect(() => {
    if (openMenu) {
      requestAnimationFrame(() => navRef.current?.querySelector("[data-mega-menu] a")?.focus());
    }
    if (mobileOpen) {
      requestAnimationFrame(() => navRef.current?.querySelector("[data-mobile-menu] a")?.focus());
    }
  }, [mobileOpen, openMenu]);

  const closeMenus = () => {
    setOpenMenu(null);
    setMobileOpen(false);
  };

  const chooseProjectCategory = (category) => {
    window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: { category } }));
    closeMenus();
  };

  const categoryItems = projectCategories.filter((category) => category !== "All");

  return (
    <header className="site-header" ref={navRef}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <nav className="nav-shell" aria-label="Main navigation">
        <a className="brand" href="/#home" onClick={closeMenus} aria-label="Mitranjan Kumar home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 42 42" role="img">
              <path d="M7 32V10l14 14L35 10v22" />
              <path d="M13 32V22m16 10V22" />
            </svg>
          </span>
          <span className="brand-name">MITRANJAN <b>KUMAR</b></span>
        </a>

        <div className="desktop-nav">
          {visibleNavLinks.map((link) => {
            if (link.label === "Work") {
              return (
                <button
                  className={`nav-link nav-menu-trigger ${openMenu === "work" ? "is-open" : ""}`}
                  key={link.href}
                  type="button"
                  aria-expanded={openMenu === "work"}
                  aria-controls="work-mega-menu"
                  onClick={() => setOpenMenu(openMenu === "work" ? null : "work")}
                  ref={workButtonRef}
                >
                  {t("work")} <FiChevronDown aria-hidden="true" />
                </button>
              );
            }
            if (link.label === "Services" && commercialPreview) {
              return (
                <button
                  className={`nav-link nav-menu-trigger ${openMenu === "services" ? "is-open" : ""}`}
                  key={link.href}
                  type="button"
                  aria-expanded={openMenu === "services"}
                  aria-controls="services-mega-menu"
                  onClick={() => setOpenMenu(openMenu === "services" ? null : "services")}
                  ref={servicesButtonRef}
                >
                  {t("services")} <FiChevronDown aria-hidden="true" />
                </button>
              );
            }
            return (
              <a
                className={`nav-link ${activeHash === link.href ? "is-active" : ""}`}
                href={`/${link.href}`}
                key={link.href}
                onClick={closeMenus}
              >
                {t(link.label.toLowerCase())}
              </a>
            );
          })}
        </div>

        <div className="nav-actions">
          <div className="language-toggle" role="group" aria-label={t("language")}>
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" aria-pressed={language === "hi"} onClick={() => setLanguage("hi")}>हिं</button>
          </div>
          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={t(theme === "dark" ? "themeDark" : "themeLight")}
            title={t(theme === "dark" ? "themeDark" : "themeLight")}
          >
            {theme === "dark" ? <FiSun aria-hidden="true" /> : <FiMoon aria-hidden="true" />}
          </button>
          <a className="nav-cta" href="/#contact" onClick={closeMenus}>
            {t("letsTalk")} <FiArrowDownRight aria-hidden="true" />
          </a>
          <button
            ref={mobileButtonRef}
            className="icon-button mobile-menu-toggle"
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setOpenMenu(null);
            }}
          >
            {mobileOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {openMenu === "work" && (
        <div className="mega-menu" id="work-mega-menu" data-mega-menu>
          <div className="mega-heading">
            <span className="eyebrow">Explore the portfolio</span>
            <a href="/#projects" onClick={closeMenus}>All projects <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="mega-categories">
            {categoryItems.map((category) => (
              <button type="button" key={category} onClick={() => chooseProjectCategory(category)}>
                <span>{category}</span><FiArrowDownRight aria-hidden="true" />
              </button>
            ))}
          </div>
          {featured && (
            <a className="mega-feature" href={`/projects/${featured.slug}/`} onClick={closeMenus}>
              <span className="mega-feature-label">Featured project</span>
              <strong>{featured.name}</strong>
              <span>{featured.shortDescription}</span>
              <FiArrowDownRight aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {openMenu === "services" && commercialPreview && (
        <div className="mega-menu services-mega" id="services-mega-menu" data-mega-menu>
          <div className="mega-heading">
            <span className="eyebrow">Practical digital work</span>
            <a href="/#services" onClick={closeMenus}>Explore services <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="mega-services">
            {serviceLinks.map((service, index) => (
              <a key={service} href="/#services" onClick={closeMenus}>
                <span className="mono">0{index + 1}</span>{service}
              </a>
            ))}
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-drawer" id="mobile-navigation" data-mobile-menu>
          {visibleNavLinks.map((link) => (
            <a href={`/${link.href}`} key={link.href} onClick={closeMenus}>{t(link.label.toLowerCase())}</a>
          ))}
          <a className="mobile-resume" href="/resume.pdf" download onClick={closeMenus}>{t("downloadResume")}</a>
        </div>
      )}
    </header>
  );
}
