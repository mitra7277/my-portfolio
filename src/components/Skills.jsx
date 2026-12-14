import { skillCategories } from "../data/skills";
import { usePortfolio } from "../context/PortfolioContext";

export default function Skills() {
  const { t } = usePortfolio();

  return (
    <section className="section-block skills-section" id="skills" aria-labelledby="skills-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("skillsEyebrow")} <span className="eyebrow-number">09</span></p>
            <h2 id="skills-title">{t("skillsTitle")}</h2>
            <p className="section-intro">{t("skillsDescription")}</p>
          </div>
        </div>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <article className="skill-group" key={category.title}>
              <span className="skill-group-number">0{index + 1}</span>
              <h3>{category.title}</h3>
              <div className="tag-row">
                {category.skills.map((skill) => <span className="tech-tag" key={skill.name}>{skill.name}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
