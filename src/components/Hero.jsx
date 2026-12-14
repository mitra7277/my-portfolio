import { useEffect, useRef } from "react";
import { FiArrowDownRight, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { usePortfolio } from "../context/PortfolioContext";

export default function Hero() {
  const { t } = usePortfolio();
  const sectionRef = useRef(null);
  const artRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const art = artRef.current;
    if (!section || !art) return undefined;

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          section.classList.toggle("is-in-view", entry.isIntersecting);
        }, { threshold: 0.05 })
      : null;
    observer?.observe(section);
    if (!observer) section.classList.add("is-in-view");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;

    const resetParallax = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      art.style.setProperty("--parallax-x", "0px");
      art.style.setProperty("--parallax-y", "0px");
    };

    const moveParallax = (event) => {
      if (reducedMotion.matches || !finePointer.matches || event.pointerType === "touch") return;
      const bounds = art.getBoundingClientRect();
      const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 8;
      const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 8;
      if (frame) window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        art.style.setProperty("--parallax-x", `${x.toFixed(1)}px`);
        art.style.setProperty("--parallax-y", `${y.toFixed(1)}px`);
        frame = 0;
      });
    };

    art.addEventListener("pointermove", moveParallax, { passive: true });
    art.addEventListener("pointerleave", resetParallax);
    return () => {
      observer?.disconnect();
      art.removeEventListener("pointermove", moveParallax);
      art.removeEventListener("pointerleave", resetParallax);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title" ref={sectionRef}>
      <div className="hero-grid-pattern" aria-hidden="true" />
      <div className="page-container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" />{t("heroEyebrow")}</p>
          <h1 id="hero-title">
            <span className="hero-title-line">Digital ideas,</span>
            <br />
            <span className="hero-title-line">built to work <span className="hero-highlight">{t("heroAccent")}</span></span>
          </h1>
          <p className="hero-lead">{t("heroLead")}</p>
          <p className="hero-description">{t("heroDescription")}</p>

          <div className="hero-actions">
            <a className="button button-primary" href="/#projects">
              {t("exploreWork")} <FiArrowDownRight aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="/#contact">
              {t("startProject")} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>

          <div className="hero-links">
            <a href={personalInfo.resumeUrl} download>
              <FiDownload aria-hidden="true" /> {t("downloadResume")}
            </a>
            <span className="hero-link-divider" aria-hidden="true" />
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <FiGithub aria-hidden="true" /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </div>
        </div>

        <div className="hero-art-wrap">
          <div className="hero-art" role="img" aria-label="Abstract illustration of connected digital building blocks" ref={artRef}>
            <div className="hero-art-topline">
              <span>MK / DIGITAL STUDIO</span>
              <span>01 — 04</span>
            </div>
            <svg className="hero-orbit" viewBox="0 0 640 560" aria-hidden="true">
              <defs>
                <linearGradient id="orbitLine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#c8fa75" stopOpacity=".9" />
                  <stop offset="1" stopColor="#c8fa75" stopOpacity=".08" />
                </linearGradient>
                <radialGradient id="orbitCore">
                  <stop offset="0" stopColor="#c8fa75" stopOpacity=".28" />
                  <stop offset="1" stopColor="#c8fa75" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="330" cy="275" r="220" fill="url(#orbitCore)" />
              <ellipse cx="330" cy="275" rx="236" ry="92" fill="none" stroke="url(#orbitLine)" strokeWidth="1.5" transform="rotate(-28 330 275)" />
              <ellipse cx="330" cy="275" rx="176" ry="222" fill="none" stroke="rgba(245,245,247,.16)" strokeWidth="1" transform="rotate(32 330 275)" />
              <path className="hero-route" d="M75 354C173 263 240 401 332 276s141-97 232-168" fill="none" stroke="#c8fa75" strokeWidth="2" strokeDasharray="3 9" />
              <circle className="hero-core-pulse" cx="331" cy="276" r="30" fill="none" stroke="#c8fa75" strokeWidth="1.5" />
              <circle cx="331" cy="276" r="18" fill="#c8fa75" />
              <circle cx="331" cy="276" r="7" fill="#0a0b10" />
              <circle cx="111" cy="319" r="6" fill="#f5f5f7" />
              <circle cx="529" cy="142" r="8" fill="#c8fa75" />
              <circle cx="430" cy="458" r="5" fill="#f5f5f7" />
              <g className="hero-orbit-track hero-orbit-track-a">
                <circle cx="566" cy="275" r="5" fill="#c8fa75" />
                <circle cx="94" cy="275" r="3" fill="#f5f5f7" />
              </g>
              <g className="hero-orbit-track hero-orbit-track-b">
                <circle cx="330" cy="52" r="4" fill="#f5f5f7" />
                <circle cx="330" cy="498" r="3" fill="#c8fa75" />
              </g>
            </svg>
            <div className="hero-art-card hero-art-card-a">
              <span className="card-index">01</span>
              <span>IDEA → INTERFACE</span>
            </div>
            <div className="hero-art-card hero-art-card-b">
              <span className="card-index">02</span>
              <span>BUILD → REFINE</span>
            </div>
            <div className="hero-art-caption">
              <span className="hero-caption-mark"><FiArrowUpRight aria-hidden="true" /></span>
              <span>Small details.<br />Useful outcomes.</span>
            </div>
            <div className="hero-art-footer">
              <span>WEB / AI / PRODUCT</span>
              <span>MEERUT, INDIA</span>
            </div>
          </div>
          <p className="visual-caption">An original abstract illustration — not a product screenshot.</p>
        </div>
      </div>
      <a className="hero-scroll" href="/#capabilities">
        <span className="scroll-line" aria-hidden="true" /> {t("scrollForWork")}
      </a>
    </section>
  );
}
