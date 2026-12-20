import React, { useState } from "react";
import { useUI, store, path, PDFButton, Select } from "./ui";
import {
  industries,
  catalog,
  goals,
  features,
  recommend,
  servicePath,
  whatsapp,
  businessNumber,
} from "./data";
import { estimateProject, formatINR as inr } from "../src/data/estimate";
import { personalInfo } from "../src/data/portfolio";
import { ArrowRight, Trash2 } from "lucide-react";
const budgets = ["Under ₹10k", "₹10k–30k", "₹30k–75k", "₹75k+", "Flexible"],
  times = ["2 weeks", "1 month", "2–3 months", "Flexible"];
function Wizard({ cart, save, add, setBrief }) {
  const [step, go] = useState(0),
    [answers, set] = useState(["", "", [], "", ""]);
  const { t } = useUI();
  const questions = [
    "Business type",
    "What is your goal?",
    "Required features",
    "Budget range",
    "Expected delivery",
    "Recommended services",
    "Review your brief",
  ];
  const choices = [industries, goals, features, budgets, times];
  const summary = answers
    .map((x, i) => questions[i] + " — " + (Array.isArray(x) ? x.join(", ") : x))
    .join("\n");
  return (
    <div className="card stack narrow">
      <small>
        {t("Service finder", "सेवा सुझाव")} · {step + 1} / 7
      </small>
      <progress aria-label="Step" max="7" value={step + 1} />
      <h1>
        {t(
          questions[step],
          [
            "व्यवसाय का प्रकार",
            "आपका लक्ष्य क्या है?",
            "ज़रूरी सुविधाएँ",
            "बजट",
            "समय सीमा",
            "सुझाई गई सेवाएँ",
            "विवरण की समीक्षा",
          ][step],
        )}
      </h1>
      <div className="stack enter" key={step}>
        {step < 5 ? (
          choices[step].map((n) => (
            <button
              key={n}
              className="outline"
              aria-pressed={
                step === 2 ? answers[2].includes(n) : answers[step] === n
              }
              onClick={() =>
                set(
                  answers.map((v, i) =>
                    i !== step
                      ? v
                      : step !== 2
                        ? n
                        : v.includes(n)
                          ? v.filter((x) => x !== n)
                          : [...v, n],
                  ),
                )
              }
            >
              {n}
            </button>
          ))
        ) : step === 5 ? (
          <>
            <p>
              Select any matches to include in your enquiry. Availability and
              timing require review.
            </p>
            {recommend(answers).map((x) => (
              <div key={x.id} className="between">
                <a href={servicePath(x)}>{x.name}</a>
                <button
                  className="outline"
                  aria-pressed={cart.includes(x.id)}
                  onClick={() => add(x)}
                >
                  {cart.includes(x.id) ? "Remove" : "Add to project"}
                </button>
              </div>
            ))}
          </>
        ) : (
          <>
            <p style={{ whiteSpace: "pre-line" }}>{summary}</p>
            {catalog
              .filter((x) => cart.includes(x.id))
              .map((x) => (
                <b key={x.id}>{x.name}</b>
              ))}
          </>
        )}
      </div>
      <div className="row wrap">
        <button
          className="outline"
          disabled={!step}
          onClick={() => go(step - 1)}
        >
          {t("Back", "पीछे")}
        </button>
        {step < 6 ? (
          <button
            disabled={step < 5 && !answers[step].length}
            className="primary"
            onClick={() => go(step + 1)}
          >
            {t("Continue", "आगे")} <ArrowRight />
          </button>
        ) : (
          <button
            className="primary"
            onClick={() => {
              setBrief(summary);
              sessionStorage.setItem("mk.v1.brief", JSON.stringify(summary));
              location.href = "/contact";
            }}
          >
            {t("Request a quote", "कोटेशन माँगें")}
          </button>
        )}
        <button
          className="text"
          onClick={() => {
            go(0);
            set(["", "", [], "", ""]);
          }}
        >
          {t("Restart", "फिर शुरू करें")}
        </button>
      </div>
    </div>
  );
}
const options = [
  ["animations", "Animation"],
  ["booking", "Booking"],
  ["payments", "Payment integration"],
  ["aiAssistant", "AI assistant"],
  ["dashboard", "Dashboard"],
  ["cms", "CMS"],
  ["hostingSetup", "Hosting setup"],
  ["integration", "Other third-party integration"],
  ["maintenance", "Maintenance & support"],
];
function Pricing({ cart, add, brief, estimate, setEstimate: set }) {
  const { t } = useUI();
  const o = estimate || {
    projectType: "business",
    pages: 5,
    complexity: "standard",
    features: {},
    timeline: "Flexible",
  };
  const update = (k, v) => set({ ...o, [k]: v });
  const selected = catalog.filter((x) => cart.includes(x.id));
  const rows = [];
  let prev = { low: 0, high: 0 },
    base = {
      projectType: o.projectType,
      pages: 1,
      complexity: "standard",
      features: {},
    };
  const line = (n, b) => {
    const cost = estimateProject(b);
    rows.push([
      n,
      inr(cost.low - prev.low) + " – " + inr(cost.high - prev.high),
    ]);
    prev = cost;
  };
  if (o.projectType !== "quote") {
    line(o.projectType + " website", base);
    base.pages = o.pages;
    line(o.pages + " page(s) · extra pages", base);
    base.complexity = o.complexity;
    line(o.complexity + " design", base);
  }
  for (const [k, n] of options)
    if (o.features[k]) {
      if (
        ["integration", "maintenance"].includes(k) ||
        o.projectType === "quote"
      )
        rows.push([n, "Quote separately"]);
      else {
        base.features[k] = true;
        line(n, base);
      }
    }
  const lines = [
    ...rows.map((r) => r.join("  •  ")),
    "Delivery request — " + o.timeline + " (subject to review)",
    "Website estimate — " +
      (o.projectType === "quote"
        ? "Request a quote"
        : inr(prev.low) + " – " + inr(prev.high)),
    ...selected.map((x) => x.name + " — confirm scope separately"),
    ...brief.split("\n"),
  ];
  return (
    <>
      <h1>{t("Project estimate", "प्रोजेक्ट का अनुमान")}</h1>
      <p>
        Indicative INR rates for one website. Additional services, support and
        delivery changes require a written quote.
      </p>
      <div className="overview">
        <div className="card stack">
          <h2>{t("Website scope", "वेबसाइट का दायरा")}</h2>
          <label>
            {t("Project size", "प्रोजेक्ट का आकार")}
            <Select
              label="Project size"
              value={o.projectType}
              onChange={(v) => update("projectType", v)}
              items={[
                "starter",
                "business",
                "premium",
                "ecommerce",
                ["quote", "Custom / non-website"],
              ]}
            />
          </label>
          <label>
            {t("Pages", "पृष्ठ")}
            <input
              type="number"
              min="1"
              max="200"
              value={o.pages}
              onChange={(e) =>
                update(
                  "pages",
                  Math.max(1, Math.min(200, Math.floor(+e.target.value))),
                )
              }
            />
          </label>
          <label>
            {t("Customization", "अनुकूलन")}
            <Select
              label="Customization"
              value={o.complexity}
              onChange={(v) => update("complexity", v)}
              items={["standard", "custom", "detailed"]}
            />
          </label>
          <label>
            {t("Delivery", "डिलीवरी")}
            <Select
              label="Delivery"
              value={o.timeline}
              items={times}
              onChange={(v) => update("timeline", v)}
            />
          </label>
          <h3>{t("Features", "सुविधाएँ")}</h3>
          {options.map(([k, n]) => (
            <label className="row" key={k}>
              <input
                type="checkbox"
                checked={!!o.features[k]}
                onChange={() =>
                  update("features", { ...o.features, [k]: !o.features[k] })
                }
              />
              {n}
            </label>
          ))}
        </div>
        <div className="stack">
          <section className="card stack">
            <div className="between">
              <h2>{t("My project", "मेरा प्रोजेक्ट")}</h2>
              <a className="text" href="/services">
                Add services
              </a>
            </div>
            {!selected.length && <p>No additional services selected.</p>}
            {selected.map((x) => (
              <div key={x.id} className="between">
                {x.name}
                <button className="text" onClick={() => add(x)}>
                  Remove
                </button>
              </div>
            ))}
          </section>
          <section className="card stack">
            <h2>{t("Estimate", "अनुमान")}</h2>
            {rows.map(([n, v]) => (
              <div key={n} className="between">
                {n}
                <b>{v}</b>
              </div>
            ))}
            <h2 key={prev.low} className="enter">
              {o.projectType === "quote"
                ? "Request a quote"
                : inr(prev.low) + " – " + inr(prev.high)}
            </h2>
            <PDFButton
              label={t("Download estimate", "अनुमान डाउनलोड करें")}
              title="Estimate - project brief"
              lines={lines}
            />
            <a
              className="primary"
              href={whatsapp(businessNumber, lines.join("\n"))}
            >
              {t("Discuss on WhatsApp", "WhatsApp पर चर्चा करें")}
            </a>
            <a className="text" href="/contact?estimate=1">
              Request a quote →
            </a>
          </section>
        </div>
      </div>
    </>
  );
}
function Contact({ summary, cart }) {
  const { t } = useUI();
  const [draft, set] = useState(null);
  const topic = new URLSearchParams(location.search).get("topic") || "";
  function send(e) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    if (
      f.fax ||
      f.Description.trim().length < 8 ||
      !f.Name.trim() ||
      !f.Business.trim() ||
      (!f["Email or phone"].includes("@") &&
        f["Email or phone"].replace(/\D/g, "").length < 8)
    ) {
      set({ error: true });
      return;
    }
    const body = [
      summary,
      topic,
      ...Object.entries(f)
        .filter(([k]) => !["fax", "privacy"].includes(k))
        .map(([k, v]) => k + " — " + v.trim()),
    ]
      .filter(Boolean)
      .join("\n");
    set({
      body,
      link:
        f.Channel === "WhatsApp"
          ? whatsapp(businessNumber, body)
          : "mailto:" +
            personalInfo.email +
            "?subject=Project%20enquiry&body=" +
            encodeURIComponent(body),
      channel: f.Channel,
    });
  }
  return (
    <div className="narrow stack">
      <h1>{t("Request a quote", "कोटेशन माँगें")}</h1>
      <p style={{ whiteSpace: "pre-line" }}>
        {summary} {topic}
      </p>
      <a className="text" href="/pricing">
        Edit selection ({cart.length})
      </a>
      <form className="card stack" onSubmit={send} onChange={() => set(null)}>
        {[
          ["Name", "नाम"],
          ["Business", "व्यवसाय"],
          ["Email or phone", "ईमेल या फ़ोन"],
        ].map(([n, h], j) => (
          <label key={n}>
            {t(n, h)}
            <input
              required
              name={n}
              maxLength="90"
              pattern={
                j === 2
                  ? "(?:[^\\s@]+@[^\\s@]+\\.[^\\s@]+|[+]?[0-9 ]{8,18})"
                  : ".*\\S.*"
              }
            />
          </label>
        ))}
        <label>
          {t("Project description", "प्रोजेक्ट विवरण")}
          <textarea name="Description" maxLength="700" required minLength="8" />
        </label>
        {[
          ["Budget", budgets],
          ["Timeline", times],
          ["Channel", ["WhatsApp", "Email"]],
        ].map(([n, list]) => (
          <label key={n}>
            {n}
            <select name={n}>
              {list.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
        ))}
        <input hidden name="fax" autoComplete="off" />
        <label className="row">
          <input type="checkbox" required name="privacy" />I consent to sharing
          this brief through my selected app.{" "}
          <a className="text" href="/privacy">
            Privacy
          </a>
        </label>
        <button className="primary">
          {t("Prepare enquiry", "संदेश तैयार करें")}
        </button>
        {draft?.error && (
          <p role="alert">
            Please check your contact details and provide at least 8 characters
            describing the project.
          </p>
        )}
        {draft?.link && (
          <>
            <p role="status">
              Draft ready. Review and send in your app. Nothing has been sent
              yet.
            </p>
            <a className="outline" href={draft.link}>
              Open {draft.channel}
            </a>
            <details>
              <summary>Review draft</summary>
              <p style={{ whiteSpace: "pre-line" }}>{draft.body}</p>
            </details>
          </>
        )}
      </form>
      <a href={"mailto:" + personalInfo.email}>{personalInfo.email}</a>
      <a href={whatsapp(businessNumber, summary + " " + topic)}>
        WhatsApp +91 7808279271
      </a>
    </div>
  );
}
export default function Enquire(props) {
  return path === "/discover" ? (
    <Wizard {...props} />
  ) : path === "/pricing" ? (
    <Pricing {...props} />
  ) : (
    <Contact {...props} />
  );
}
