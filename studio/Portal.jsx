import React, { useState } from "react";
import {
  LayoutDashboard,
  FolderKanban,
  Files,
  ScrollText,
  ReceiptText,
  Wallet,
  MessagesSquare,
  Headphones,
  Settings,
  Bell,
  Plus,
  ArrowRight,
  Check,
  CalendarDays,
  ChevronRight,
  Clock3,
  Send,
  FileText,
  CheckCircle2,
  Search,
  Layers,
  Eye,
  MountainSnow,
} from "lucide-react";
import Frame from "./Frame";
import { Chart, Metrics } from "./Chart";
import {
  State,
  Empty,
  PDFButton,
  store,
  Modal,
  useUI,
  Icon,
  Select,
} from "./ui";
import { formatINR as money } from "../src/data/estimate";
import {
  initial,
  phases,
  samples,
  pay,
  balance,
  total,
  status,
  installment,
} from "./demo";
const nav = [
  ["Overview", LayoutDashboard, "सारांश"],
  ["Projects", FolderKanban, "प्रोजेक्ट"],
  ["Files", Files, "फ़ाइलें"],
  ["Quotations", ScrollText, "कोटेशन"],
  ["Invoices", ReceiptText, "बिल"],
  ["Payments", Wallet, "भुगतान"],
  ["Messages", MessagesSquare, "संदेश"],
  ["Support", Headphones, "सहायता"],
  ["Settings", Settings, "सेटिंग्स"],
];
const name = (i) => samples[i.n][0],
  uid = (prefix) =>
    prefix + "-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
  today = () =>
    new Date().toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

export default function Portal() {
  const [d, save] = store("demo", initial),
    [page, setPage] = useState("Overview"),
    [modal, show] = useState(""),
    [focus, setFocus] = useState(0),
    [inv, setInv] = useState(""),
    [quote, setQuote] = useState(null),
    [kind, setKind] = useState("Full"),
    [receipt, setReceipt] = useState(null),
    [q, search] = useState(""),
    [filter, select] = useState("All");
  const { t } = useUI();
  const go = (n) => {
    setPage(n);
    show("");
    search("");
    select("All");
    window.scrollTo(0, 0);
  };
  const change = (patch, msg) =>
    save({
      ...d,
      ...patch,
      ...(msg && d.alerts ? { notes: [msg, ...d.notes], read: false } : {}),
    });
  const p = d.projects[focus],
    i = d.invoices.find((x) => x.id === inv),
    active = d.projects.filter((x) => x.step < 5),
    paid = d.payments.reduce((a, x) => a + x.amount, 0),
    due = d.invoices.reduce((a, x) => a + balance(x), 0);
  const openInvoice = (x) => {
    setInv(x.id);
    setKind(x.paid ? "Full" : "Advance");
    show("Demo invoice");
  };
  function approve() {
    if (d.invoices.some((x) => x.quote === quote.id)) return;
    const x = {
      n: quote.n,
      id: uid("INV"),
      paid: 0,
      date: today(),
      quote: quote.id,
    };
    change(
      {
        invoices: [x, ...d.invoices],
        quotes: d.quotes.map((y) =>
          y.id === quote.id ? { ...y, invoice: x.id } : y,
        ),
      },
      "Quotation approved • " + x.id,
    );
    openInvoice(x);
  }
  function confirm() {
    const next = pay(d, i.id, kind, i.paid, uid("REC"), today());
    if (next === d) return;
    change(next, "Demo payment recorded • " + i.id);
    setReceipt(next.payments[0]);
    show("Demo payment confirmed");
  }
  const matches = (x, s) =>
    JSON.stringify(x).toLowerCase().includes(q.trim().toLowerCase()) &&
    (filter === "All" || filter === s);
  const controls = (options = []) => (
    <div className="row wrap">
      <label className="search">
        <Search />
        <input
          type="search"
          placeholder={"Search " + page.toLowerCase()}
          aria-label={"Search " + page}
          value={q}
          onChange={(e) => search(e.target.value)}
        />
      </label>
      {options.length > 0 && (
        <Select
          label="Filter status"
          items={["All", ...options]}
          value={filter}
          onChange={select}
        />
      )}
    </div>
  );
  const link = (n, label = "View all") => (
    <button className="text" onClick={() => go(n)}>
      {label}
      <ArrowRight />
    </button>
  );
  const project = (x, j) => (
    <div key={x.n} className="project stack">
      <div className="between">
        <div className="row">
          <i className={"tile t" + x.n}>
            {x.n === 0 ? <MountainSnow /> : x.n === 1 ? <Layers /> : <Files />}
          </i>
          <div>
            <button
              className="title"
              onClick={() => {
                setFocus(j);
                show("Project details");
              }}
            >
              {name(x)}
              <ChevronRight />
            </button>
            <small>
              {x.step === 5 ? "Delivered" : "Due"} {x.due}
            </small>
          </div>
        </div>
        <State>{x.step === 5 ? "Completed" : "Active"}</State>
      </div>
      <div className="track">
        <div className="between">
          <small>{phases[Math.min(4, x.step)]}</small>
          <b>{x.step * 20}%</b>
        </div>
        <progress aria-label={name(x)} value={x.step} max="5" />
      </div>
    </div>
  );
  const invoices = d.invoices.filter((x) =>
    matches([x, name(x), status(x)], status(x)),
  );
  const table = (overview = false) => (
    <section className="card">
      <div className="between">
        <h2>{overview ? "Recent invoices" : "All invoices"}</h2>
        {overview && link("Invoices")}
      </div>
      {invoices.length ? (
        <div className="scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Invoice",
                  "Project",
                  "Issued",
                  "Total",
                  "Balance",
                  "Status",
                  "",
                ].map((n) => (
                  <th key={n}>{n}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {invoices.slice(0, overview ? 3 : undefined).map((x) => (
                <tr key={x.id}>
                  <td>
                    <button className="text" onClick={() => openInvoice(x)}>
                      {x.id}
                    </button>
                  </td>
                  <td>{name(x)}</td>
                  <td>{x.date}</td>
                  <td>{money(total(x))}</td>
                  <td>{money(balance(x))}</td>
                  <td>
                    <State>{status(x)}</State>
                  </td>
                  <td>
                    <Icon label={"View " + x.id} onClick={() => openInvoice(x)}>
                      <ChevronRight />
                    </Icon>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <Empty />
      )}
    </section>
  );
  const receiptPDF = (r) => (
    <PDFButton
      label="Demo receipt"
      title={"Demo receipt " + r.id}
      lines={[
        d.company,
        r.date,
        r.invoice,
        name(d.invoices.find((x) => x.id === r.invoice)),
        r.kind + " payment • " + money(r.amount),
        "Simulated only. No money received.",
      ]}
    />
  );
  const file = (x, j) => (
    <div key={j} className="card stack">
      <FileText />
      <h2>{x.file}</h2>
      <p>{name(x)}</p>
      <button
        className="outline"
        onClick={() => {
          setFocus(j);
          show("Deliverable preview");
        }}
      >
        <Eye />
        Preview
      </button>
    </div>
  );
  const filtered = (xs, render) => (xs.length ? xs.map(render) : <Empty />);
  function post(e) {
    e.preventDefault();
    const text = e.target.elements.text.value.trim();
    if (!text) return;
    if (page === "Messages" && !modal)
      change({ messages: [...d.messages, ["You", text]] });
    else {
      const type =
        modal === "Request revision" ? "Revision • " + name(p) : "Support";
      change(
        { tickets: [{ title: text, type, status: "Open" }, ...d.tickets] },
        type + " request created",
      );
      go("Support");
    }
    e.target.reset();
  }
  return (
    <Frame
      nav={nav}
      page={page}
      go={go}
      reset={() => {
        save(initial);
        setFocus(0);
        go("Overview");
      }}
      identity={
        <button
          aria-label={"Profile " + (d.name[0] + d.company[0]).toUpperCase()}
          className="avatar"
          onClick={() => go("Settings")}
        >
          {d.name[0]}
          {d.company[0]}
        </button>
      }
      actions={
        <Icon
          label="Notifications"
          onClick={() => {
            show("Notifications");
            change({ read: true });
          }}
        >
          <Bell />
          {!d.read && <em className="unread" />}
        </Icon>
      }
    >
      <div className="between head">
        <div>
          <h1>
            {page === "Overview"
              ? t("Welcome back, ", "स्वागत है, ") + d.name
              : t(page, nav.find((x) => x[0] === page)[2])}
          </h1>
          <p>
            {page === "Overview"
              ? t(
                  "Here’s what’s happening with your projects.",
                  "आपके प्रोजेक्ट की ताज़ा जानकारी।",
                )
              : d.company + " / " + t("Demo workspace", "डेमो कार्यक्षेत्र")}
          </p>
        </div>
        <button className="primary" onClick={() => show("Select a service")}>
          <Plus />
          {t("New quotation", "नया कोटेशन")}
        </button>
      </div>
      {page === "Overview" && (
        <>
          <Metrics
            items={[
              [
                t("Active projects", "सक्रिय प्रोजेक्ट"),
                active.length,
                FolderKanban,
              ],
              [
                t("Completed", "पूर्ण"),
                d.projects.length - active.length,
                CheckCircle2,
              ],
              [t("Total paid", "कुल भुगतान"), money(paid), Wallet],
              [t("Outstanding", "बकाया"), money(due), Clock3],
            ]}
          />
          <div className="overview">
            <section className="card stack">
              <div className="between">
                <h2>{t("Project progress", "प्रोजेक्ट प्रगति")}</h2>
                {link("Projects")}
              </div>
              {(active.length ? active : d.projects)
                .slice(0, 2)
                .map((x) => project(x, d.projects.indexOf(x)))}
            </section>
            <Chart paid={paid} due={due} />
          </div>
          {table(true)}
        </>
      )}
      {page === "Projects" && (
        <>
          {controls(["Active", "Completed"])}
          {filtered(
            d.projects.filter((x) =>
              matches([x, name(x)], x.step === 5 ? "Completed" : "Active"),
            ),
            (x) => (
              <section key={x.n} className="card stack">
                {project(x, x.n)}
                <div className="row wrap">
                  <button
                    className="outline"
                    onClick={() => {
                      setFocus(x.n);
                      show("Project details");
                    }}
                  >
                    {t("Timeline & requirements", "समयरेखा और आवश्यकताएँ")}
                  </button>
                  <button
                    className="text"
                    onClick={() => {
                      setFocus(x.n);
                      show("Request revision");
                    }}
                  >
                    {t("Request revision", "संशोधन का अनुरोध")}
                  </button>
                </div>
              </section>
            ),
          )}
        </>
      )}
      {page === "Files" && (
        <>
          {controls()}
          <div className="grid">
            {filtered(
              d.projects.filter((x) => matches([x, name(x)])),
              (x) => file(x, x.n),
            )}
          </div>
        </>
      )}
      {page === "Invoices" && (
        <>
          {controls(["Paid", "Partial", "Pending"])}
          {table()}
        </>
      )}
      {page === "Payments" && (
        <>
          <div className="card between">
            <div>
              <small>Pending demo balance</small>
              <h2>{money(due)}</h2>
            </div>
            {link("Invoices", "View invoices")}
          </div>
          {controls()}
          <section className="card stack">
            <h2>{t("Demo payment history", "डेमो भुगतान इतिहास")}</h2>
            {filtered(
              d.payments.filter((r) => matches(r)),
              (r) => (
                <div className="between item" key={r.id}>
                  <div>
                    <b>
                      {money(r.amount)} · Demo {r.kind}
                    </b>
                    <small>
                      {r.invoice} / {r.date}
                    </small>
                  </div>
                  {receiptPDF(r)}
                </div>
              ),
            )}
          </section>
        </>
      )}
      {page === "Quotations" && (
        <>
          {controls(["Pending", "Approved"])}
          {filtered(
            d.quotes.filter((x) =>
              matches([x, name(x)], x.invoice ? "Approved" : "Pending"),
            ),
            (x) => (
              <div className="card between" key={x.id}>
                <div>
                  <h2>{name(x)}</h2>
                  <small>
                    {x.id} · {money(total(x))} ·{" "}
                    {x.invoice ? "Approved" : "Pending approval"}
                  </small>
                </div>
                <button
                  className="outline"
                  onClick={() =>
                    x.invoice
                      ? openInvoice(d.invoices.find((y) => y.id === x.invoice))
                      : (setQuote(x), show("Demo quotation"))
                  }
                >
                  {x.invoice ? "View invoice" : "Review quote"}
                </button>
              </div>
            ),
          )}
        </>
      )}
      {page === "Messages" && (
        <div className="card stack">
          <h2>Studio conversation</h2>
          <p>Fictional messages only. Nothing leaves this tab.</p>
          {d.messages.map(([who, text], j) => (
            <div key={j} className={"bubble " + (who === "You" ? "mine" : "")}>
              <b>{who}</b>
              <div>{text}</div>
            </div>
          ))}
          <form className="row" onSubmit={post}>
            <input
              maxLength="400"
              name="text"
              aria-label="Message"
              required
              pattern=".*\S.*"
              placeholder="Write a sample message"
            />
            <button className="primary">
              <Send />
              Send
            </button>
          </form>
        </div>
      )}
      {page === "Support" && (
        <>
          <div className="between">
            {controls(["Open", "Resolved"])}
            <button className="outline" onClick={() => show("New ticket")}>
              {t("New ticket", "नया टिकट")}
            </button>
          </div>
          {filtered(
            d.tickets.filter((x) => matches(x, x.status)),
            (x) => (
              <div className="card between" key={d.tickets.indexOf(x)}>
                <div>
                  <small>{x.type}</small>
                  <h2>{x.title}</h2>
                  <State>{x.status}</State>
                </div>
                <button
                  className="outline"
                  onClick={() =>
                    change({
                      tickets: d.tickets.map((y) =>
                        x === y
                          ? {
                              ...y,
                              status: y.status === "Open" ? "Resolved" : "Open",
                            }
                          : y,
                      ),
                    })
                  }
                >
                  {x.status === "Open" ? "Resolve" : "Reopen"}
                </button>
              </div>
            ),
          )}
        </>
      )}
      {page === "Settings" && (
        <form
          className="card stack"
          onSubmit={(e) => {
            e.preventDefault();
            let f = new FormData(e.target);
            change({
              name: f.get("first").trim(),
              company: f.get("company").trim(),
              alerts: f.has("alerts"),
            });
            go("Overview");
          }}
        >
          <h2>Sample profile</h2>
          <p>Use fictional details only.</p>
          <label>
            First name
            <input
              name="first"
              defaultValue={d.name}
              required
              pattern=".*\S.*"
              maxLength="30"
            />
          </label>
          <label>
            Company
            <input
              name="company"
              defaultValue={d.company}
              required
              pattern=".*\S.*"
              maxLength="50"
            />
          </label>
          <label className="row">
            <input type="checkbox" name="alerts" defaultChecked={d.alerts} />
            Local notifications
          </label>
          <button className="primary">{t("Save settings", "सेटिंग्स सहेजें")}</button>
        </form>
      )}
      {modal && (
        <Modal key={modal} title={modal} close={() => show("")}>
          {modal === "Notifications" && (
            <>
              {d.notes.map((n, j) => (
                <div className="item" key={j}>
                  {n}
                </div>
              ))}
              {!d.notes.length ? (
                <Empty>All caught up.</Empty>
              ) : (
                <button
                  className="outline"
                  onClick={() => change({ notes: [] })}
                >
                  Clear notifications
                </button>
              )}
            </>
          )}
          {modal === "Project details" && (
            <>
              <h3>
                {name(p)} · {p.step * 20}%
              </h3>
              <p>Requirements — {p.brief}</p>
              {phases.map((n, j) => (
                <div key={n} className="between">
                  <span className="row">
                    {j < p.step ? <Check /> : <Clock3 />}
                    {n}
                  </span>
                  <small>
                    {new Date(
                      Date.parse(p.start) +
                        ((Date.parse(p.due + " 00:00:00 GMT") -
                          Date.parse(p.start)) *
                          j) /
                          4,
                    ).toLocaleDateString("en-GB", { timeZone: "UTC" })}
                  </small>
                </div>
              ))}
              {p.step < 5 && (
                <button
                  className="primary"
                  onClick={() =>
                    change(
                      {
                        projects: d.projects.map((x) =>
                          x === p ? { ...p, step: p.step + 1 } : x,
                        ),
                      },
                      phases[p.step] + " complete",
                    )
                  }
                >
                  Simulate next milestone
                </button>
              )}
              <button
                className="outline"
                onClick={() => show("Deliverable preview")}
              >
                View deliverable
              </button>
              <button className="text" onClick={() => show("Request revision")}>
                {t("Request revision", "संशोधन का अनुरोध")}
              </button>
            </>
          )}
          {modal === "Deliverable preview" && (
            <>
              <div className={"preview t" + p.n}>
                <MountainSnow size={54} />
                <h2>{p.file}</h2>
                {p.note}
              </div>
              <p>{p.brief}</p>
              <PDFButton
                title={"Demo - " + p.file}
                lines={[name(p), p.note, p.brief]}
              />
            </>
          )}
          {["Request revision", "New ticket"].includes(modal) && (
            <form onSubmit={post} className="stack">
              <label>
                Describe your request
                <textarea
                  name="text"
                  maxLength="450"
                  required
                  placeholder="Fictional details only"
                />
              </label>
              <button className="primary">Create demo ticket</button>
            </form>
          )}
          {modal === "Select a service" && (
            <>
              <p>Choose a fictional service to simulate a quote and payment.</p>
              {samples.map(([n, c], j) => (
                <button
                  className="outline between"
                  key={n}
                  onClick={() => {
                    const x = { n: j, id: uid("Q") };
                    change({ quotes: [x, ...d.quotes] });
                    setQuote(x);
                    show("Demo quotation");
                  }}
                >
                  {n}
                  <b>{money(c)}</b>
                </button>
              ))}
            </>
          )}
          {modal === "Demo quotation" && (
            <>
              <small>{quote.id} · Pending approval</small>
              <h3>{name(quote)}</h3>
              <p>
                Includes a discovery session, working prototype and one
                revision. Sample pricing only.
              </p>
              <h2>{money(total(quote))}</h2>
              <button className="primary" onClick={approve}>
                {t(
                  "Approve & generate demo invoice",
                  "स्वीकार करें और डेमो बिल बनाएँ",
                )}
              </button>
            </>
          )}
          {modal === "Demo invoice" && (
            <>
              <State>{status(i)}</State>
              <h3>
                {i.id} / {name(i)}
              </h3>
              <p>
                {d.company} · {i.date}
              </p>
              {[
                ["Invoice total", total(i)],
                ["Demo payments", i.paid],
                ["Outstanding", balance(i)],
              ].map(([k, v]) => (
                <div key={k} className="between">
                  {k}
                  <b>{money(v)}</b>
                </div>
              ))}
              <PDFButton
                label="Download sample invoice"
                title={"Demo invoice " + i.id}
                lines={[
                  d.company,
                  i.date,
                  name(i),
                  "Total " + money(total(i)),
                  "Paid " + money(i.paid),
                  "Outstanding " + money(balance(i)),
                  status(i),
                ]}
              />
              {balance(i) > 0 && (
                <>
                  <label>
                    Demo payment type
                    <Select
                      label="Demo payment type"
                      value={kind}
                      onChange={setKind}
                      items={[
                        ...(!i.paid ? [["Advance", "Advance · 50%"]] : []),
                        ["Milestone", "Milestone · up to 25%"],
                        ["Full", "Full balance"],
                      ]}
                    />
                  </label>
                  <button
                    className="primary"
                    onClick={() => show("Demo checkout preview")}
                  >
                    {t("Preview demo checkout", "डेमो चेकआउट देखें")}
                  </button>
                </>
              )}
            </>
          )}
          {modal === "Demo checkout preview" && (
            <>
              <small>
                {i.id} / {kind}
              </small>
              <h3>{name(i)}</h3>
              <h2>{money(installment(i, kind))}</h2>
              <p>
                No money will move. Your remaining demo balance will be{" "}
                {money(balance(i) - installment(i, kind))}.
              </p>
              <button className="primary" onClick={confirm}>
                {t("Confirm demo payment", "डेमो भुगतान की पुष्टि करें")}
              </button>
              <button className="outline" onClick={() => show("Demo invoice")}>
                Back to invoice
              </button>
            </>
          )}
          {modal === "Demo payment confirmed" && (
            <>
              <CheckCircle2 />
              <h3>{money(receipt.amount)} simulated</h3>
              <p>
                Remaining demo balance {money(balance(i))}. No funds
                transferred.
              </p>
              {receiptPDF(receipt)}
              {link("Payments", "Payment history")}
            </>
          )}
        </Modal>
      )}
    </Frame>
  );
}
