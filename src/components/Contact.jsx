import { useState } from "react";
import { FiArrowUpRight, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin } from "react-icons/fi";
import { personalInfo } from "../data/portfolio";
import { usePortfolio } from "../context/PortfolioContext";

const initialForm = {
  name: "",
  email: "",
  company: "",
  service: "",
  budget: "",
  timeline: "",
  message: "",
  consent: false,
};

export default function Contact() {
  const { t } = usePortfolio();
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("");

  const updateForm = (event) => {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setStatus("");
  };

  const enquiryText = () => [
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    form.company && `Company: ${form.company}`,
    form.service && `Topic: ${form.service}`,
    form.budget && `Budget: ${form.budget}`,
    form.timeline && `Timeline: ${form.timeline}`,
    "",
    form.message,
  ].filter((line) => line !== false).join("\n");

  const openEmailDraft = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(enquiryText());
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(enquiryText());
      setStatus(t("contactCopied"));
    } catch (error) {
      setStatus(t("copyFailed"));
    }
  };

  return (
    <section className="section-block contact-section" id="contact" aria-labelledby="contact-title">
      <div className="page-container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">{t("contactEyebrow")} <span className="eyebrow-number">12</span></p>
            <h2 id="contact-title">{t("contactTitle")}</h2>
            <p className="section-intro">{t("contactDescription")}</p>
          </div>
        </div>

        <div className="contact-layout">
          <aside className="contact-aside">
            <p>{t("contactMailtoNote")}</p>
            <a className="contact-detail" href={`mailto:${personalInfo.email}`}>
              <FiMail aria-hidden="true" />
              <span><small>Email</small><strong>{personalInfo.email}</strong></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <div className="contact-detail">
              <FiMapPin aria-hidden="true" />
              <span><small>{t("locationLabel")}</small><strong>{personalInfo.location}</strong></span>
            </div>
            <div className="about-social-links">
              <a href={personalInfo.github} target="_blank" rel="noreferrer"><FiGithub aria-hidden="true" /> GitHub <FiArrowUpRight aria-hidden="true" /></a>
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer"><FiLinkedin aria-hidden="true" /> LinkedIn <FiArrowUpRight aria-hidden="true" /></a>
            </div>
          </aside>

          <form className="contact-form" onSubmit={openEmailDraft}>
            <div className="contact-form-grid">
              <div className="form-field">
                <label htmlFor="contact-name">{t("contactName")}</label>
                <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={updateForm} required maxLength="100" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">{t("contactEmail")}</label>
                <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={updateForm} required maxLength="254" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-company">{t("contactCompany")}</label>
                <input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={updateForm} maxLength="120" />
              </div>
              <div className="form-field">
                <label htmlFor="contact-service">{t("contactService")}</label>
                <select id="contact-service" name="service" value={form.service} onChange={updateForm}>
                  <option value="">{t("selectOne")}</option>
                  {["Website", "Web application", "AI & automation", "Data project", "Collaboration", "Other"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-budget">{t("contactBudget")}</label>
                <select id="contact-budget" name="budget" value={form.budget} onChange={updateForm}>
                  <option value="">{t("selectOne")}</option>
                  {["Not sure yet", "Under ₹10,000", "₹10,000–₹25,000", "₹25,000+", "Prefer not to say"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contact-timeline">{t("contactTimeline")}</label>
                <select id="contact-timeline" name="timeline" value={form.timeline} onChange={updateForm}>
                  <option value="">{t("selectOne")}</option>
                  {["Flexible", "Within a month", "1–3 months", "Exploring"].map((item) => <option key={item}>{item}</option>)}
                </select>
              </div>
              <div className="form-field form-field-full">
                <label htmlFor="contact-message">{t("contactMessage")}</label>
                <textarea id="contact-message" name="message" rows="5" value={form.message} onChange={updateForm} required maxLength="3000" />
              </div>
            </div>
            <label className="check-option contact-consent">
              <input type="checkbox" name="consent" checked={form.consent} onChange={updateForm} required />
              <span>{t("contactConsent")}</span>
            </label>
            <div className="contact-actions">
              <button type="submit" className="button button-primary">{t("contactOpenEmail")} <FiArrowUpRight aria-hidden="true" /></button>
              <button type="button" className="button button-secondary" onClick={copyEnquiry} disabled={!form.consent || !form.name || !form.email || !form.message}>
                <FiCopy aria-hidden="true" /> {t("contactCopy")}
              </button>
            </div>
            {status && <p className="form-feedback" role="status">{status}</p>}
            <p className="form-privacy-note">{t("contactMailtoNote")}</p>
          </form>
        </div>
      </div>
    </section>
  );
}
