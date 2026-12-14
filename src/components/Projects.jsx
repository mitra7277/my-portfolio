import { useEffect, useMemo, useRef, useState } from "react";
import { FiGrid, FiList, FiSearch } from "react-icons/fi";
import { projects } from "../data/projects";
import { usePortfolio } from "../context/PortfolioContext";
import ProjectCard from "./ProjectCard";

const categories = [...new Set(projects.map((project) => project.category))];
const statuses = [...new Set(projects.map((project) => project.status))];

function statusKey(status) {
  return `status${status.replace(/\s+/g, "")}`;
}

export default function Projects() {
  const { t } = usePortfolio();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [view, setView] = useState("grid");
  const initialHash = window.location.hash.slice(1);
  const [cardsMounted, setCardsMounted] = useState(
    Boolean(initialHash && initialHash !== "home" && initialHash !== "projects"),
  );
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleFilter = (event) => {
      if (event.detail?.category && categories.includes(event.detail.category)) {
        setCategory(event.detail.category);
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("portfolio:filter", handleFilter);
    return () => window.removeEventListener("portfolio:filter", handleFilter);
  }, []);

  useEffect(() => {
    const prepareForNavigation = () => setCardsMounted(true);
    window.addEventListener("portfolio:prepare-navigation", prepareForNavigation);
    if (cardsMounted) {
      return () => window.removeEventListener("portfolio:prepare-navigation", prepareForNavigation);
    }

    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      setCardsMounted(true);
      return () => window.removeEventListener("portfolio:prepare-navigation", prepareForNavigation);
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setCardsMounted(true);
        observer.disconnect();
      }
    }, { rootMargin: "800px 0px" });
    observer.observe(section);
    return () => {
      window.removeEventListener("portfolio:prepare-navigation", prepareForNavigation);
      observer.disconnect();
    };
  }, [cardsMounted]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const matchesStatus = status === "All" || project.status === status;
      const searchable = [
        project.name,
        project.shortDescription,
        project.description,
        project.category,
        ...project.stack,
      ].join(" ").toLowerCase();
      return matchesCategory && matchesStatus && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [category, query, status]);

  return (
    <section
      className="section-block projects-section"
      id="projects"
      aria-labelledby="projects-title"
      data-cards-ready={cardsMounted}
      ref={sectionRef}
    >
      <div className="page-container">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">{t("archiveEyebrow")} <span className="eyebrow-number">02</span></p>
            <h2 id="projects-title">{t("allProjectsTitle")}</h2>
            <p className="section-intro">{t("projectsIntro")}</p>
          </div>
          <span className="project-count"><strong>{String(projects.length).padStart(2, "0")}</strong> {t("projectsCountLabel")}</span>
        </div>

        <div className="project-controls">
          <label className="project-search">
            <FiSearch aria-hidden="true" />
            <span className="sr-only">{t("searchProjects")}</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
            />
          </label>
          <label className="project-status-filter">
            <span className="sr-only">{t("filterByStatus")}</span>
            <select value={status} onChange={(event) => setStatus(event.target.value)}>
              <option value="All">{t("allStatuses")}</option>
              {statuses.map((item) => <option value={item} key={item}>{t(statusKey(item))}</option>)}
            </select>
          </label>
          <div className="view-switch" role="group" aria-label={t("projectView")}>
            <button type="button" onClick={() => setView("grid")} aria-pressed={view === "grid"} aria-label={t("gridView")}>
              <FiGrid aria-hidden="true" />
            </button>
            <button type="button" onClick={() => setView("list")} aria-pressed={view === "list"} aria-label={t("listView")}>
              <FiList aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="category-filters" role="group" aria-label={t("filterByCategory")}>
          <button type="button" className={category === "All" ? "filter-chip is-active" : "filter-chip"} onClick={() => setCategory("All")} aria-pressed={category === "All"}>
            {t("allCategories")}
          </button>
          {categories.map((item) => (
            <button
              type="button"
              className={category === item ? "filter-chip is-active" : "filter-chip"}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="results-count" aria-live="polite">
          {t("showingProjects").replace("{count}", String(filteredProjects.length))}
        </p>
        {cardsMounted && filteredProjects.length ? (
          <div className={`projects-grid ${view === "list" ? "projects-list-view" : ""}`}>
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : cardsMounted ? (
          <div className="empty-projects">
            <p>{t("noProjectsFound")}</p>
            <button type="button" className="text-link" onClick={() => { setCategory("All"); setStatus("All"); setQuery(""); }}>
              {t("resetFilters")}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
