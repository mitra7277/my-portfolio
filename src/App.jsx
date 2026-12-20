import { lazy, memo, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Capabilities from "./components/Capabilities";
import FeaturedProjects from "./components/FeaturedProjects";
import Projects from "./components/Projects";
const commercialPreviewEnabled = import.meta.env.VITE_ENABLE_COMMERCIAL_PREVIEW === "true";
const Services = commercialPreviewEnabled ? lazy(() => import("./components/Services")) : null;
const DemoShowcase = commercialPreviewEnabled ? lazy(() => import("./components/DemoShowcase")) : null;
import Process from "./components/Process";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import EducationCertifications from "./components/EducationCertifications";
const PricingEstimator = commercialPreviewEnabled ? lazy(() => import("./components/PricingEstimator")) : null;
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectDetail from "./components/ProjectDetail";
import NotFound from "./components/NotFound";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import { translations } from "./data/translations";
import { projects } from "./data/projects";
import useReveal from "./hooks/useReveal";

const siteOrigin = "https://my-portfolio-five-flame-40.vercel.app";

function PageMetadata({ title, description, path, image = "/og-image.svg" }) {
  useEffect(() => {
    document.title = title;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = `${siteOrigin}${path}`;
    const descriptionMeta = document.querySelector('meta[name="description"]');
    if (descriptionMeta) descriptionMeta.content = description;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) ogDescription.content = description;
    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = `${siteOrigin}${path}`;
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage) ogImage.content = `${siteOrigin}${image}`;
  }, [description, image, path, title]);

  return null;
}

const HomePage = memo(function HomePage() {
  const { commercialPreview, t } = usePortfolio();
  const revealRef = useReveal();
  const commercialPreviewRef = useRef(null);
  const [commercialPreviewReady, setCommercialPreviewReady] = useState(false);

  useEffect(() => {
    if (!commercialPreview || !Services || !DemoShowcase) return undefined;

    const sentinel = commercialPreviewRef.current;
    if (!sentinel) return undefined;

    const preparePreview = () => setCommercialPreviewReady(true);
    window.addEventListener("portfolio:prepare-navigation", preparePreview);
    if (!("IntersectionObserver" in window)) {
      preparePreview();
      return () => window.removeEventListener("portfolio:prepare-navigation", preparePreview);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        preparePreview();
        observer.disconnect();
      }
    }, { rootMargin: "900px 0px" });
    observer.observe(sentinel);

    return () => {
      observer.disconnect();
      window.removeEventListener("portfolio:prepare-navigation", preparePreview);
    };
  }, [commercialPreview]);

  useEffect(() => {
    let observer;
    let timeoutId;

    const scrollToHash = () => {
      observer?.disconnect();
      window.clearTimeout(timeoutId);
      const id = window.location.hash.slice(1);
      if (!id) return;
      if (id !== "home" && id !== "projects") {
        window.dispatchEvent(new Event("portfolio:prepare-navigation"));
      }

      const scrollWhenAvailable = () => {
        const target = document.getElementById(id);
        if (!target) return false;
        const projects = document.getElementById("projects");
        if (
          id !== "home" &&
          id !== "projects" &&
          projects?.dataset.cardsReady !== "true"
        ) return false;
        requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
        observer?.disconnect();
        observer = undefined;
        window.clearTimeout(timeoutId);
        return true;
      };

      if (!scrollWhenAvailable()) {
        observer = new MutationObserver(scrollWhenAvailable);
        observer.observe(document.getElementById("main-content") || document.body, {
          childList: true,
          subtree: true,
        });
        timeoutId = window.setTimeout(() => observer?.disconnect(), 3000);
      }
    };

    window.addEventListener("hashchange", scrollToHash);
    scrollToHash();
    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      observer?.disconnect();
      window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main-content" ref={revealRef}>
        <Hero />
        <Capabilities />
        <FeaturedProjects />
        <Projects />
        {commercialPreview && Services && DemoShowcase ? (
          <div className="commercial-preview-boundary" ref={commercialPreviewRef}>
            {commercialPreviewReady ? (
              <Suspense fallback={<div className="page-container preview-loading" role="status">{t("loadingPreview")}</div>}>
                <>
                  <Services />
                  <DemoShowcase />
                  <Process />
                </>
              </Suspense>
            ) : null}
          </div>
        ) : (
          <>
            <Process />
          </>
        )}
        <About />
        <Skills />
        <Experience />
        <EducationCertifications />
        {commercialPreview && PricingEstimator && (
          <Suspense fallback={<div className="page-container preview-loading" role="status">{t("loadingPreview")}</div>}>
            <PricingEstimator />
          </Suspense>
        )}
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </>
  );
});

export default function App() {
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("en");
  const [pathname, setPathname] = useState(window.location.pathname.replace(/\/+$/, "") || "/");
  const commercialPreview = commercialPreviewEnabled;
  const t = useCallback(
    (key) => translations[language]?.[key] || translations.en[key] || key,
    [language],
  );

  useEffect(() => {
    const updatePath = () => setPathname(window.location.pathname.replace(/\/+$/, "") || "/");
    window.addEventListener("popstate", updatePath);
    return () => window.removeEventListener("popstate", updatePath);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.theme !== theme) root.dataset.theme = theme;
    if (root.lang !== language) root.lang = language;
  }, [language, theme]);
  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!media.matches) return undefined;
    const aura = document.createElement("div");
    aura.className = "pointer-aura";
    aura.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);
    let x = 0, y = 0, tx = 0, ty = 0, frame = 0, initialized = false;
    const tick = () => {
      x += (tx - x) * .22; y += (ty - y) * .22;
      aura.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > .2) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const move = (event) => {
      if (document.documentElement.dataset.motionPaused === "true") { aura.classList.remove("is-visible"); return; }
      tx = event.clientX; ty = event.clientY;
      if (!initialized) { x = tx; y = ty; initialized = true; }
      aura.classList.add("is-visible");
      aura.classList.toggle("is-interactive", event.target instanceof Element && !!event.target.closest("a, button, [role='button'], input, select, textarea, summary"));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const hide = () => aura.classList.remove("is-visible");
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", hide);
    window.addEventListener("blur", hide);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
      window.removeEventListener("blur", hide);
      aura.remove();
    };
  }, []);
  
  const contextValue = {
    theme,
    setTheme,
    language,
    setLanguage,
    t,
    commercialPreview,
  };

  const projectMatch = pathname.match(/^\/projects\/([^/]+)$/);
  const activeProject = projectMatch
    ? projects.find((project) => project.slug === decodeURIComponent(projectMatch[1]))
    : null;

  if (projectMatch && activeProject) {
    return (
      <PortfolioProvider value={contextValue}>
        <PageMetadata
          title={`${activeProject.name} — Mitranjan Kumar`}
          description={activeProject.shortDescription}
          path={`/projects/${activeProject.slug}/`}
          image={activeProject.screenshots[0]?.src || "/og-image.svg"}
        />
        <Navbar />
        <main id="main-content">
          <ProjectDetail project={activeProject} />
        </main>
        <Footer />
      </PortfolioProvider>
    );
  }

  if (pathname !== "/" && pathname !== "/index.html") {
    return (
      <PortfolioProvider value={contextValue}>
        <PageMetadata
          title={`Page not found — Mitranjan Kumar`}
          description={t("notFoundDescription")}
          path={`${pathname}/`}
        />
        <Navbar />
        <main id="main-content">
          <NotFound />
        </main>
        <Footer />
      </PortfolioProvider>
    );
  }

  return (
    <PortfolioProvider value={contextValue}>
      <PageMetadata
        title="Mitranjan Kumar — Web Developer & AI Automation Builder"
        description="Mitranjan Kumar builds websites, AI-assisted applications, and digital products. Explore verified projects, academic work, and experiments."
        path="/"
      />
      <HomePage />
    </PortfolioProvider>
  );
}
