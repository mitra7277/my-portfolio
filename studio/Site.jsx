import { discover } from "./assistant";
import React, { useState, lazy, Suspense } from "react";
import {
  Logo,
  Tools,
  Icon,
  Modal,
  State,
  Empty,
  useUI,
  path,
  store,
  Select,
} from "./ui";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  ChevronDown,
  CodeXml,
  Bot,
  Workflow,
  ChartNoAxesCombined,
  Search,
  PenTool,
  ShoppingBag,
  Cloud,
  BriefcaseBusiness,
  GraduationCap,
  LayoutGrid,
  List,
  Layers,
  PanelTop,
  Check,
  SlidersHorizontal,
  Leaf,
  Sparkles,
  ArrowDownRight,
} from "lucide-react";
import { projects } from "../src/data/projects";
import { personalInfo as me } from "../src/data/portfolio";
import {
  categories,
  groups,
  slug,
  industries,
  primary,
  needs,
  catalog,
  servicePath,
  career,
  sitePages,
  whatsapp,
  businessNumber,
} from "./data";
import Prototype from "./Khata";
import Chat from "./Chat";
const Enquire = lazy(() => import("./Enquire"));
const icons = [
  CodeXml,
  Bot,
  Workflow,
  ChartNoAxesCombined,
  Search,
  PenTool,
  ShoppingBag,
  Cloud,
  BriefcaseBusiness,
  GraduationCap,
];
const pages = [
  ["/", "Home", "होम"],
  ["/services", "Services", "सेवाएँ"],
  ["/products", "Products", "उत्पाद"],
  ["/industries", "Industries", "उद्योग"],
  ["/projects", "Projects", "प्रोजेक्ट"],
  ["/pricing", "Pricing", "मूल्य"],
  ["/about", "About", "परिचय"],
  ["/contact", "Contact", "संपर्क"],
];
const segment = path.split("/")[2];
const Link = ({ to, children, alt = false }) => (
  <a className={alt ? "outline" : "primary"} href={to}>
    {children}
    <ArrowUpRight />
  </a>
);
function GroupLinks({ short = false }) {
  return (
    <div className={short ? "grid" : "groupMenu"}>
      {groups.slice(0, short ? 6 : 10).map(([n, nums], j) => {
        const I = icons[j];
        return (
          <a key={n} className="groupLink" href={"/services?group=" + j}>
            <i>
              <I />
            </i>
            <div>
              <b>{n}</b>
              <small>
                {nums.reduce((a, v) => a + categories[v - 1].names.length, 0)}{" "}
                services
              </small>
            </div>
            <ArrowUpRight />
          </a>
        );
      })}
    </div>
  );
}
function Header({ count }) {
  const [open, set] = useState(false),
    { t, local } = useUI();
  return (
    <>
      <div className="utility">
        <div className="container between">
          <a href={career}>{t("Career portfolio", "करियर पोर्टफोलियो")} ↗</a>
          <div className="row">
            <a href="/pricing">
              {t("My project", "मेरा प्रोजेक्ट")} ({count})
            </a>
            <Tools />
          </div>
        </div>
      </div>
      <header className="container siteNav between">
        <Logo />
        <nav>
          {pages.map(([url, n, h]) =>
            url === "/services" ? (
              <button key={url} onClick={() => set("Services")}>
                {t(n, h)}
                <ChevronDown />
              </button>
            ) : (
              <a
                key={url}
                aria-current={path === url ? "page" : undefined}
                href={url}
              >
                {t(n, h)}
              </a>
            ),
          )}
        </nav>
        <div className="row">
          <Link to="/client-demo">{t("Client demo", "क्लाइंट डेमो")}</Link>
          <Icon data-menu label="Open menu" onClick={() => set("Navigation")}>
            <Menu />
          </Icon>
        </div>
      </header>
      {open && (
        <Modal title={open} close={() => set(false)}>
          {open === "Navigation" && (
            <nav className="mobileNav">
              {pages.map(([url, n, h]) => (
                <a key={url} href={url}>
                  {t(n, h)}
                </a>
              ))}
              <a href="/client-demo">Client demo</a>
              {local && <a href="/admin-demo">Admin preview</a>}
            </nav>
          )}
          <a className="text" href="/services">
            {t("Browse all 599 services", "सभी 599 सेवाएँ देखें")} <ArrowRight />
          </a>
          <GroupLinks />
        </Modal>
      )}
    </>
  );
}
function Hero() {
  const { t } = useUI();
  return (
    <section className="hero">
      <div className="stack">
        <span className="eyebrow">
          <em />{" "}
          {t("Digital services & business solutions", "स्वतंत्र डिजिटल स्टूडियो")}
        </span>
        <h1>
          {t("Run your business", "आपका व्यवसाय")}
          <br />
          <span>{t("your way.", "आपके तरीके से।")}</span>
        </h1>
        <p>
          {t(
            "From your first online store to a custom inventory dashboard, find tools that fit how your team works.",
            "ऑनलाइन दुकान से लेकर स्टॉक के हिसाब तक, अपने काम के लिए सही आपका व्यवसाय खोजें।",
          )}
        </p>
        <div className="row wrap">
          <Link to="/services">{t("Explore services", "सेवाएँ देखें")}</Link>
          <Link alt to="/contact">
            {t("Get a quote", "कोटेशन माँगें")}
          </Link>
        </div>
        <a className="text" href="/discover">
          {t("Find my solution", "मेरे लिए सुझाव")} →
        </a>
      </div>
      <a className="heroArt" href="/client-demo">
        <div className="orbit" />
        <div className="glass" />
        <div className="model">
          <div className="between">
            <div className="row">
              <img src="/mark.svg" width="28" height="28" alt="" />
              <b>Client portal</b>
            </div>
            <span className="avatar">AG</span>
          </div>
          <small>PROJECT OVERVIEW</small>
          <h2>Storefront redesign</h2>
          <div className="between">
            <State>Active</State>
            <b>60%</b>
          </div>
          <progress value="60" max="100" aria-label="Sample progress" />
          <div className="fakeLines">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="floatCard row">
          <i>
            <Check />
          </i>
          <div>
            <b>Design approved</b>
            <small>Milestone 02</small>
          </div>
        </div>
        <span className="artLabel">
          Interactive demo <ArrowUpRight />
        </span>
      </a>
    </section>
  );
}
function Section({ title, to, children }) {
  return (
    <section className="block stack">
      <div className="between">
        <h2>{title}</h2>
        {to && (
          <a className="text" href={to}>
            View all <ArrowRight />
          </a>
        )}
      </div>
      {children}
    </section>
  );
}
// Native lazy loading may fetch several large cards on a slow connection.
function ProjectShot({ shot }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const image = ref.current;
    if (!window.IntersectionObserver) {
      image.src = shot.src;
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      image.src = shot.src;
      observer.disconnect();
    }, { rootMargin: "360px" });
    observer.observe(image);
    return () => observer.disconnect();
  }, [shot.src]);
  return <img ref={ref} className="shot" width={shot.width} height={shot.height}
    decoding="async" alt={shot.alt} />;
}
function Projects({ items = projects }) {
  return (
    <div className="grid">
      {items.map((x) => (
        <a
          key={x.slug}
          href={"/projects/" + x.slug}
          className="card stack lift"
        >
          {x.screenshots[0] && (
            <ProjectShot shot={x.screenshots[0]} />
          )}
          <State>{x.status}</State>
          <h3>
            {x.name} <ArrowUpRight />
          </h3>
          <p>{x.shortDescription}</p>
        </a>
      ))}
    </div>
  );
}
function Case({ x }) {
  return (
    <div className="stack narrow">
      <State>{x.status}</State>
      <h1>{x.name}</h1>
      <p>{x.slug === "novabazaar" ? x.shortDescription : x.description}</p>
      {x.screenshots.map((s) => (
        <img key={s.src} className="shot" {...s} />
      ))}
      <h2>Challenge</h2>
      <p>{x.problem}</p>
      <h2>Approach</h2>
      <p>
        {x.slug === "novabazaar"
          ? "Catalog discovery and owner workflows are separated. Current checkout capabilities require independent verification."
          : x.approach}
      </p>
      <p>
        {x.role} · {x.stack.join(" / ")}
      </p>
      <div className="row wrap">
        {x.liveUrl && <Link to={x.liveUrl}>Visit project</Link>}
        {x.storeUrl && <Link to={x.storeUrl}>Store listing</Link>}
        {x.githubUrl && (
          <Link alt to={x.githubUrl}>
            GitHub
          </Link>
        )}
        <Link to="/contact" alt>
          Discuss similar work
        </Link>
      </div>
    </div>
  );
}
function Khata({ full = false }) {
  return (
    <>
      <section className="khata between">
        <div className="stack">
          <span className="eyebrow">
            <Leaf /> Business tools
          </span>
          <h2>KhataSaathi</h2>
          <p>
            Kaam aur business manage karne ke liye simple, customizable digital
            tools.
          </p>
          <Link to={full ? "/contact?topic=KhataSaathi" : "/khata-saathi"}>
            {full ? "Discuss customization" : "Explore business tools"}
          </Link>
        </div>
        <div className="ledger">
          <Layers />
          <h3>KhataSaathi</h3>
          <small>Concept illustration</small>
          <div className="bars">
            {[26, 50, 35, 78, 62, 92, 75].map((n) => (
              <span key={n} style={{ height: n + "%" }} />
            ))}
          </div>
        </div>
      </section>
      {full && (
        <>
          <p>
            Explore 12 original interactive prototypes. Original KhataSaathi
            tools are Consultation Only.
          </p>
          <Industries />
        </>
      )}
    </>
  );
}
function Industries() {
  return (
    <div className="grid">
      {industries.map((n, j) => (
        <a key={n} className="card stack lift" href={"/industries/" + slug(n)}>
          <small>{needs[j]}</small>
          <h3>{n} ↗</h3>
          <State>Open prototype</State>
        </a>
      ))}
    </div>
  );
}
function Home() {
  const { t } = useUI();
  return (
    <>
      <Hero />
      <form
        className="finder row"
        onSubmit={(e) => {
          e.preventDefault();
          location.href =
            "/services?q=" + encodeURIComponent(e.target.elements.q.value);
        }}
      >
        <Search />
        <input
          name="q"
          aria-label={t("Find a solution", "समाधान खोजें")}
          placeholder={t(
            "Search services, products or demos…",
            "सेवाएँ, उत्पाद या डेमो खोजें…",
          )}
        />
        <button className="primary">{t("Search", "खोजें")}</button>
      </form>
      <Section title={t("Popular services", "लोकप्रिय सेवाएँ")} to="/services">
        <GroupLinks short />
      </Section>
      <Section title={t("Featured products", "चुनिंदा उत्पाद")} to="/products">
        <Projects items={[projects[0], projects[3], projects[4]]} />
      </Section>
      <Khata />
      <Section title={t("Browse by industry", "उद्योग चुनें")} to="/industries">
        <Industries />
      </Section>
      <Section title={t("Selected work", "चुनिंदा प्रोजेक्ट")} to="/projects">
        <Projects
          items={projects.filter((x) =>
            ["changebeacon", "webfreedom-pro", "paperwork-pilot-ai"].includes(
              x.slug,
            ),
          )}
        />
      </Section>
      <div className="card between">
        <h2>
          {t("Track delivery, revisions and invoices", "प्रोजेक्ट और बिल देखें")}
        </h2>
        <Link alt to="/client-demo">
          {t("Try the client portal", "क्लाइंट डेमो")}
        </Link>
      </div>
      <div className="card between">
        <h2>
          {t("What could your website cost?", "वेबसाइट की लागत कितनी होगी?")}
        </h2>
        <Link to="/pricing">{t("Build an estimate", "अनुमान लगाएँ")}</Link>
      </div>
      <Section title={t("Working together", "हमारी प्रक्रिया")}>
        <div className="grid">
          {[
            "Share your business goal and constraints.",
            "Review a written scope, price and timeline.",
            "Check milestones and approve the handover.",
          ].map((n, j) => (
            <div className="card stack" key={n}>
              <span className="eyebrow">0{j + 1}</span>
              <h3>{n}</h3>
            </div>
          ))}
        </div>
      </Section>
      <Section title={t("Common questions", "सामान्य प्रश्न")}>
        {[
          [
            "Where do I start?",
            "Use the service finder to narrow down your brief. You can change your choices before sending an enquiry.",
          ],
          [
            "Is the estimate final?",
            "No. A written quote confirms scope, payment terms and delivery dates.",
          ],
          [
            "Can I pay through this site?",
            "The client portal uses fictional data. No funds are collected.",
          ],
        ].map(([n, v]) => (
          <details key={n}>
            <summary>{n}</summary>
            <p>{v}</p>
          </details>
        ))}
      </Section>
      <div className="between block">
        <h2>{t("Tell me about your project", "अपने प्रोजेक्ट के बारे में बताएँ")}</h2>
        <a
          className="text"
          href={whatsapp(
            businessNumber,
            "Hello, I would like to discuss a project.",
          )}
        >
          WhatsApp ↗
        </a>
        <Link to="/contact">{t("Get in touch", "संपर्क करें")}</Link>
      </div>
    </>
  );
}
function Directory({ cart, add, cat }) {
  const { t } = useUI(),
    [params, set] = useState(new URLSearchParams(location.search)),
    [limit, more] = useState(24);
  const get = (k) => params.get(k) || "",
    update = (k, v) => {
      const next = new URLSearchParams(params);
      if (v) next.set(k, v);
      else next.delete(k);
      history.replaceState(null, "", path + "?" + next);
      set(next);
      more(24);
    };
  const q = get("q").trim().toLowerCase();
  const [comp, compare] = store("compare", []),
    [recent] = store("recent", []);
  const found = q ? discover(q) : { services: catalog, links: [] };
  const links =
    cat || get("group") || get("cat") || get("status") ? [] : found.links;
  const results = found.services.filter(
    (x) =>
      (!cat || cat.num === x.num) &&
      (!get("group") || get("group") === String(x.group)) &&
      (!get("cat") || get("cat") === x.num) &&
      (!get("status") || get("status") === x.status),
  );
  const shown = results.slice(0, limit);
  return (
    <div className="stack">
      <h1>{cat?.title || t("Explore services", "सेवाएँ खोजें")}</h1>
      <p>
        {cat?.description ||
          t(
            "599 services across 49 categories. Confirm scope and availability before booking.",
            "49 श्रेणियों में 599 सेवाएँ। बुकिंग से पहले उपलब्धता की पुष्टि करें।",
          )}
      </p>
      {!cat && <details className="card stack"><summary>Browse service categories</summary><ul>{categories.map(c => <li key={c.slug}><a href={"/category/" + c.slug + "/"}>{c.title}</a></li>)}</ul></details>}
      <div className="card stack">
        <input
          aria-label="Search services"
          type="search"
          list="suggest"
          value={get("q")}
          onChange={(e) => update("q", e.target.value)}
          placeholder={t(
            "Search websites, AI, data and more…",
            "वेबसाइट, एआई, डेटा खोजें…",
          )}
        />
        <datalist id="suggest">
          {results.slice(0, 6).map((x) => (
            <option key={x.id}>{x.name}</option>
          ))}
        </datalist>
        <div className="row wrap">
          {!cat && (
            <>
              <Select
                label="Service group"
                value={get("group")}
                onChange={(v) => update("group", v)}
                items={[
                  ["", t("All groups", "सभी समूह")],
                  ...groups.map(([n], j) => [j, n]),
                ]}
              />
              <Select
                label="Category"
                value={get("cat")}
                onChange={(v) => update("cat", v)}
                items={[
                  ["", t("All categories", "सभी श्रेणियाँ")],
                  ...categories.map((c) => [c.num, c.title]),
                ]}
              />
            </>
          )}
          <Select
            label="Availability"
            value={get("status")}
            onChange={(v) => update("status", v)}
            items={[
              ["", t("Any availability", "सभी स्थितियाँ")],
              "Available for enquiry",
              "Consultation",
              "Planned",
            ]}
          />
          <a className="text" href={path}>
            {t("Reset filters", "फ़िल्टर हटाएँ")}
          </a>
        </div>
      </div>
      <div className="between">
        <b role="status">
          {results.length} {t("services", "सेवाएँ")}
        </b>
        <div className="row">
          <Icon label="Grid view" onClick={() => update("view", "")}>
            <LayoutGrid />
          </Icon>
          <Icon label="List view" onClick={() => update("view", "list")}>
            <List />
          </Icon>
        </div>
      </div>
      {links.length > 0 && (
        <div className="grid">
          {links.map((l) => (
            <a
              key={l.path}
              className={"card stack lift " + (l.demo ? "retail" : "")}
              href={l.path}
            >
              <small>
                {l.demo
                  ? t("Interactive prototype", "इंटरैक्टिव डेमो")
                  : t("Product or project", "उत्पाद या प्रोजेक्ट")}
              </small>
              <h3>{l.name} ↗</h3>
              {l.demo && (
                <span>
                  {needs[industries.findIndex((n) => l.path.endsWith(slug(n)))]}
                </span>
              )}
            </a>
          ))}
        </div>
      )}
      {!q && !cat && (
        <div className="row wrap">
          <b>
            {recent.length
              ? t("Recently viewed", "हाल ही में देखा")
              : t("Popular", "लोकप्रिय")}
          </b>
          {(recent.length ? recent : ["01-01", "01-02", "01-09"])
            .map((id) => catalog.find((x) => x.id === id))
            .filter(Boolean)
            .map((x) => (
              <a className="chip" key={x.id} href={servicePath(x)}>
                {x.name}
              </a>
            ))}
        </div>
      )}
      {comp.length > 0 && (
        <section className="stack">
          <div className="between">
            <h2>
              {t("Compare services", "सेवाओं की तुलना")} · {comp.length}/3
            </h2>
            <button onClick={() => compare([])}>{t("Clear", "हटाएँ")}</button>
          </div>
          <div className="grid">
            {catalog
              .filter((x) => comp.includes(x.id))
              .map((x) => (
                <article key={x.id} className="card stack">
                  <h3>{x.name}</h3>
                  <State>{x.status}</State>
                  <p>{x.deliverables}</p>
                  <b>{x.pricing}</b>
                  <button
                    className="text"
                    onClick={() => compare(comp.filter((k) => k !== x.id))}
                  >
                    {t("Remove", "हटाएँ")}
                  </button>
                </article>
              ))}
          </div>
        </section>
      )}
      {!shown.length && !links.length && (
        <Empty>
          {t(
            "No matches. Try a shorter phrase or reset filters.",
            "कोई परिणाम नहीं। छोटा शब्द खोजें या फ़िल्टर हटाएँ।",
          )}
        </Empty>
      )}
      {[...new Set(shown.map((x) => categories[Number(x.num) - 1]))].map(
        (c) => {
          const list = shown.filter((x) => x.num === c.num);
          return list.length ? (
            <details open key={c.num}>
              <summary>
                {c.title} ({results.filter((x) => x.num === c.num).length})
              </summary>
              <div className={get("view") === "list" ? "stack" : "grid"}>
                {list.map((x) => (
                  <article
                    className={
                      "card " +
                      (get("view") === "list" ? "between" : "stack lift")
                    }
                    key={x.id}
                  >
                    <State>{x.status}</State>
                    <h3>
                      <a href={servicePath(x)}>{x.name} ↗</a>
                    </h3>
                    <label className="row">
                      <input
                        type="checkbox"
                        checked={comp.includes(x.id)}
                        disabled={comp.length >= 3 && !comp.includes(x.id)}
                        onChange={() =>
                          compare(
                            comp.includes(x.id)
                              ? comp.filter((k) => k !== x.id)
                              : [...comp, x.id],
                          )
                        }
                      />
                      {t("Compare", "तुलना करें")}
                    </label>
                    <button className="text" onClick={() => add(x)}>
                      {cart.includes(x.id)
                        ? "Remove from project"
                        : t("Add to project", "प्रोजेक्ट में जोड़ें")}
                    </button>
                  </article>
                ))}
              </div>
              {!cat && (
                <a className="text" href={"/category/" + c.slug}>
                  Explore category ↗
                </a>
              )}
            </details>
          ) : null;
        },
      )}
      {results.length > limit && (
        <button className="outline" onClick={() => more(limit + 24)}>
          {t("Show more services", "और सेवाएँ देखें")}
        </button>
      )}
      <Link to="/pricing">
        {t("Review project", "प्रोजेक्ट देखें")} ({cart.length})
      </Link>
    </div>
  );
}
function Detail({ x, cart, add, summary }) {
  const { t } = useUI();
  const [, remember] = store("recent", []);
  React.useEffect(() => {
    remember((old) => [x.id, ...old.filter((k) => k !== x.id)].slice(0, 4));
  }, [x.id]);
  const examples = projects.filter((p) => x.projects.includes(p.slug));
  return (
    <div className="stack">
      <a className="text" href={"/category/" + categories[+x.num - 1].slug}>
        {x.category}
      </a>
      <h1>{x.name}</h1>
      <State>{x.status}</State>
      <p>
        {x.use}. {x.scope ? null : x.description}
      </p>
      {x.demo && <Link to={x.demo}>View booking prototype</Link>}
      <div className="row wrap">
        <Link to={"/contact?topic=" + encodeURIComponent(x.name)}>
          {t("Request a quote", "कोटेशन माँगें")}
        </Link>
        <button className="outline" onClick={() => add(x)}>
          {cart.includes(x.id)
            ? t("Remove from project", "प्रोजेक्ट से हटाएँ")
            : t("Add to project", "प्रोजेक्ट में जोड़ें")}
        </button>
        {businessNumber && (
          <Link to={whatsapp(businessNumber, summary + "\n" + x.name)}>
            {t("Discuss on WhatsApp", "WhatsApp पर चर्चा करें")}
          </Link>
        )}
      </div>
      <div className="grid">
        {[
          [t("Possible deliverables", "क्या मिलेगा"), x.deliverables],
          [
            t("What to share", "क्या साझा करें"),
            x.scope?.input ||
              "Your goal, audience, examples and preferred timeline. Use redacted samples only.",
          ],
          [t("Possible tools", "संभावित तकनीक"), x.technologies],
        ].map(([n, v]) => (
          <div className="card stack" key={n}>
            <h3>{n}</h3>
            <p>{v}</p>
          </div>
        ))}
      </div>
      <details open>
        <summary>What does the quote cover?</summary>
        <p>
          {x.scope && <strong>{x.scope.exclude} </strong>}Scope and revisions
          are agreed in writing. Hosting, licenses, advertising spend and
          ongoing support are excluded unless specified.
        </p>
      </details>
      <details>
        <summary>When can work start?</summary>
        <p>
          Timing depends on the brief and confirmed availability. Planned
          services have no committed start date.
        </p>
      </details>
      {examples.length > 0 && (
        <>
          <h2>Related work</h2>
          <Projects items={examples} />
        </>
      )}
      <h2>Related services</h2>
      {catalog
        .filter((y) => x.related.includes(y.name) && y.num === x.num)
        .map((y) => (
          <a className="text" key={y.id} href={servicePath(y)}>
            {y.name}
          </a>
        ))}
    </div>
  );
}
export default function Site() {
  const { t } = useUI();
  const [cart, save] = store("cart", []),
    [brief, setBrief] = store("brief", "");
  const add = (x) =>
    save(
      cart.includes(x.id) ? cart.filter((y) => y !== x.id) : [...cart, x.id],
    );
  const [estimate, setEstimate] = store("estimate", null);
  const summary = [
    "Hello Mitranjan, I would like a project quote.",
    ...catalog.filter((a) => cart.includes(a.id)).map((a) => a.name),
    brief,
    estimate &&
      "Website estimate preferences — " +
        estimate.projectType +
        ", " +
        estimate.pages +
        " pages, " +
        estimate.complexity +
        ", " +
        estimate.timeline +
        ", " +
        Object.keys(estimate.features)
          .filter((k) => estimate.features[k])
          .join(", "),
  ]
    .filter(Boolean)
    .join("\n");
  const props = {
    cart,
    save,
    add,
    brief,
    setBrief,
    summary,
    estimate,
    setEstimate,
  };
  const p = projects.find((x) => x.slug === segment),
    x = catalog.find((x) => x.slug === segment),
    c = categories.find((x) => x.slug === segment),
    j = industries.findIndex((n) => slug(n) === segment);
  function content() {
    if (path === "/") return <Home />;
    if (path === "/services" || (c && path === "/category/" + segment))
      return <Directory cat={c} {...props} />;
    if (x && path === servicePath(x)) return <Detail x={x} {...props} />;
    if (path === "/khata-saathi") return <Khata full />;
    if (path === "/industries")
      return (
        <>
          <h1>{t("Industry solutions", "उद्योग समाधान")}</h1>
          <Industries />
        </>
      );
    if (j >= 0 && path === "/industries/" + segment)
      return (
        <>
          <Prototype index={j} brief={summary} />
          <h2>Related services</h2>
          {catalog
            .filter((x) => +x.num === primary[j])
            .slice(0, 6)
            .map((x) => (
              <a className="text" key={x.id} href={servicePath(x)}>
                {x.name}
              </a>
            ))}
        </>
      );
    if (path === "/products")
      return (
        <>
          <h1>{t("Digital products", "डिजिटल उत्पाद")}</h1>
          <Khata />
          <Projects
            items={projects.filter((x) =>
              ["Live", "Published", "Private Testing"].includes(x.status),
            )}
          />
          <p>
            ReflowLedger and SupplyMargin · Availability and demo links
            unverified.
          </p>
        </>
      );
    if (path === "/projects")
      return (
        <>
          <h1>{t("Project archive", "प्रोजेक्ट संग्रह")}</h1>
          <Projects />
        </>
      );
    if (p && path === "/projects/" + segment) return <Case x={p} />;
    if (["/contact", "/pricing", "/discover"].includes(path))
      return (
        <Suspense fallback={<div className="skeleton">Loading…</div>}>
          <Enquire {...props} />
        </Suspense>
      );
    if (path === "/about")
      return (
        <div className="stack narrow">
          <h1>{me.name}</h1>
          <h2>{me.role}</h2>
          {me.about.map((v) => (
            <p key={v}>{v}</p>
          ))}
          <Link to={career}>Career portfolio</Link>
          <Link alt to={me.resumeUrl}>
            Download resume
          </Link>
        </div>
      );
    if (path === "/privacy")
      return (
        <>
          <h1>Privacy</h1>
          <p>
            Preferences, project selections and sample records stay in this
            tab’s session storage. Reset Demo clears its sample changes. Use
            fictional details only. The enquiry form opens your email app for
            review. Your email provider handles any message you send. Hosting
            providers may process request logs. Send privacy requests to{" "}
            {me.email}.
          </p>
        </>
      );
    if (path === "/terms")
      return (
        <>
          <h1>Service terms</h1>
          <p>
            Estimates are indicative. Delivery, rights, revisions, support and
            fees require a written agreement. Third-party services may have
            separate costs. Demos create no orders or payment obligations.
          </p>
        </>
      );
    return (
      <>
        <h1>Page not found</h1>
        <Link to="/">Back home</Link>
      </>
    );
  }
  return (
    <div className="site">
      <Header count={cart.length} />
      <main id="main" className="container stack enter">
        {path !== "/" && (
          <div className="row crumb wrap">
            <a href="/">Home</a> /{" "}
            {path.split("/").length === 3 && (
              <>
                <a
                  href={
                    path.startsWith("/projects")
                      ? "/projects"
                      : path.startsWith("/industries")
                        ? "/industries"
                        : "/services"
                  }
                >
                  Browse
                </a>{" "}
                /{" "}
              </>
            )}
            {sitePages[path] ||
              p?.name ||
              x?.name ||
              c?.title ||
              industries[j] ||
              "404"}
          </div>
        )}
        {content()}
      </main>
      <footer>
        <div className="container between">
          <Logo />
          <div className="row wrap">
            {[
              ["/privacy", "Privacy"],
              ["/terms", "Terms"],
              [me.github, "GitHub"],
              [me.resumeUrl, "Resume"],
              [career, "Career portfolio"],
              ["/contact", "Contact"],
            ].map(([l, n]) => (
              <a key={l} href={l}>
                {n}
              </a>
            ))}
          </div>
        </div>
      </footer>
      <Chat
        brief={
          summary +
          "\n" +
          (x?.name ||
            industries[j] ||
            new URLSearchParams(location.search).get("topic") ||
            "")
        }
      />
    </div>
  );
}
