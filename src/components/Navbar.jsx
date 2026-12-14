import { useEffect, useRef, useState } from "react";
import {
  FiArrowDownRight,
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiPause,
  FiPlay,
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
  const [closingMenu, setClosingMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileClosing, setMobileClosing] = useState(false);
  const [motionPaused, setMotionPaused] = useState(
    () => document.documentElement.dataset.motionPaused === "true",
  );
  const [activeHash, setActiveHash] = useState(window.location.hash || "#home");
  const navRef = useRef(null);
  const workButtonRef = useRef(null);
  const servicesButtonRef = useRef(null);
  const mobileButtonRef = useRef(null);
  const menuTimerRef = useRef(null);
  const drawerTimerRef = useRef(null);

  const visibleNavLinks = navLinks.filter((link) => !link.commercial || commercialPreview);
  const featured = projects.find((project) => project.slug === "bizagent-ai");

  const closeMegaMenu = () => {
    if (!openMenu) return;
    window.clearTimeout(menuTimerRef.current);
    setClosingMenu(openMenu);
    setOpenMenu(null);
    menuTimerRef.current = window.setTimeout(() => setClosingMenu(null), 190);
  };

  const toggleMegaMenu = (name) => {
    if (openMenu === name) {
      closeMegaMenu();
      return;
    }

    window.clearTimeout(menuTimerRef.current);
    setClosingMenu(openMenu);
    setOpenMenu(name);
    if (openMenu) {
      menuTimerRef.current = window.setTimeout(() => setClosingMenu(null), 190);
    } else {
      setClosingMenu(null);
    }
  };

  const closeMobileDrawer = () => {
    if (!mobileOpen) return;
    window.clearTimeout(drawerTimerRef.current);
    setMobileOpen(false);
    setMobileClosing(true);
    drawerTimerRef.current = window.setTimeout(() => setMobileClosing(false), 190);
  };

  const toggleMobileDrawer = () => {
    if (mobileOpen) {
      closeMobileDrawer();
      return;
    }

    window.clearTimeout(drawerTimerRef.current);
    setMobileClosing(false);
    setMobileOpen(true);
    closeMegaMenu();
  };

  const closeMenus = () => {
    closeMegaMenu();
    closeMobileDrawer();
  };

  useEffect(() => {
    const updateHash = () => setActiveHash(window.location.hash || "#home");
    const onOutside = (event) => {
      if (!navRef.current?.contains(event.target)) {
        closeMegaMenu();
        closeMobileDrawer();
      }
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        const wasMobileOpen = mobileOpen;
        const previousMenu = openMenu;
        closeMegaMenu();
        closeMobileDrawer();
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
    const sectionIds = ["home", "projects", "about", "contact"];
    if (commercialPreview) sectionIds.push("services", "pricing");
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length || !("IntersectionObserver" in window)) return undefined;

    const observer = new IntersectionObserver((entries) => {
      const current = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (current) setActiveHash(`#${current.target.id}`);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [commercialPreview]);

  useEffect(() => {
    const root = document.documentElement;
    if (motionPaused) root.dataset.motionPaused = "true";
    else delete root.dataset.motionPaused;
  }, [motionPaused]);

  useEffect(() => () => {
    window.clearTimeout(menuTimerRef.current);
    window.clearTimeout(drawerTimerRef.current);
  }, []);

  useEffect(() => {
    if (openMenu) {
      requestAnimationFrame(() => navRef.current?.querySelector("[data-mega-menu].is-open a")?.focus());
    }
    if (mobileOpen) {
      requestAnimationFrame(() => navRef.current?.querySelector("[data-mobile-menu] a")?.focus());
    }
  }, [mobileOpen, openMenu]);

  const chooseProjectCategory = (category) => {
    window.dispatchEvent(new CustomEvent("portfolio:filter", { detail: { category } }));
    closeMenus();
    requestAnimationFrame(() => workButtonRef.current?.focus());
  };

  const categoryItems = projectCategories.filter((category) => category !== "All");
  const showWorkMenu = openMenu === "work" || closingMenu === "work";
  const workMenuOpen = openMenu === "work";
  const showServicesMenu = openMenu === "services" || closingMenu === "services";
  const servicesMenuOpen = openMenu === "services";
  const showMobileDrawer = mobileOpen || mobileClosing;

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
                  aria-current={activeHash === "#projects" ? "location" : undefined}
                  aria-controls="work-mega-menu"
                  onClick={() => toggleMegaMenu("work")}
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
                  onClick={() => toggleMegaMenu("services")}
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
                aria-current={activeHash === link.href ? "location" : undefined}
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
          <button
            type="button"
            className="icon-button motion-toggle"
            onClick={() => setMotionPaused(!motionPaused)}
            aria-label={t(motionPaused ? "motionResume" : "motionPause")}
            aria-pressed={motionPaused}
            title={t(motionPaused ? "motionResume" : "motionPause")}
          >
            {motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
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
            onClick={toggleMobileDrawer}
          >
            {mobileOpen ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {showWorkMenu && (
        <div
          className={`mega-menu ${workMenuOpen ? "is-open" : "is-closing"}`}
          id="work-mega-menu"
          data-mega-menu
          aria-hidden={!workMenuOpen}
        >
          <div className="mega-heading">
            <span className="eyebrow">Explore the portfolio</span>
            <a href="/#projects" tabIndex={workMenuOpen ? 0 : -1} onClick={closeMenus}>All projects <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="mega-categories">
            {categoryItems.map((category) => (
              <button type="button" key={category} tabIndex={workMenuOpen ? 0 : -1} onClick={() => chooseProjectCategory(category)}>
                <span>{category}</span><FiArrowDownRight aria-hidden="true" />
              </button>
            ))}
          </div>
          {featured && (
            <a className="mega-feature" href={`/projects/${featured.slug}/`} tabIndex={workMenuOpen ? 0 : -1} onClick={closeMenus}>
              <span className="mega-feature-label">Featured project</span>
              <strong>{featured.name}</strong>
              <span>{featured.shortDescription}</span>
              <FiArrowDownRight aria-hidden="true" />
            </a>
          )}
        </div>
      )}

      {showServicesMenu && commercialPreview && (
        <div
          className={`mega-menu services-mega ${servicesMenuOpen ? "is-open" : "is-closing"}`}
          id="services-mega-menu"
          data-mega-menu
          aria-hidden={!servicesMenuOpen}
        >
          <div className="mega-heading">
            <span className="eyebrow">Practical digital work</span>
            <a href="/#services" tabIndex={servicesMenuOpen ? 0 : -1} onClick={closeMenus}>Explore services <FiArrowDownRight aria-hidden="true" /></a>
          </div>
          <div className="mega-services">
            {serviceLinks.map((service, index) => (
              <a key={service} href="/#services" tabIndex={servicesMenuOpen ? 0 : -1} onClick={closeMenus}>
                <span className="mono">0{index + 1}</span>{service}
              </a>
            ))}
          </div>
        </div>
      )}

      {showMobileDrawer && (
        <div
          className={`mobile-drawer ${mobileOpen ? "is-open" : "is-closing"}`}
          id="mobile-navigation"
          data-mobile-menu
          aria-hidden={!mobileOpen}
        >
          {visibleNavLinks.map((link) => (
            <a href={`/${link.href}`} key={link.href} tabIndex={mobileOpen ? 0 : -1} onClick={closeMenus}>{t(link.label.toLowerCase())}</a>
          ))}
          <a className="mobile-resume" href="/resume.pdf" download tabIndex={mobileOpen ? 0 : -1} onClick={closeMenus}>{t("downloadResume")}</a>
          <button
            className="mobile-motion-toggle"
            type="button"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMotionPaused(!motionPaused)}
            aria-label={t(motionPaused ? "motionResume" : "motionPause")}
            aria-pressed={motionPaused}
          >
            {motionPaused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
            {t(motionPaused ? "motionResume" : "motionPause")}
          </button>
        </div>
      )}
    </header>
  );
}
