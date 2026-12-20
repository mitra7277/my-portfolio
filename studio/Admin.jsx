import React, { useState } from "react";
import {
  Users,
  Layers,
  Briefcase,
  Boxes,
  Inbox,
  Ticket,
  ChartPie,
  SlidersHorizontal,
  Wallet,
  ReceiptText,
  ScrollText,
  Settings,
  Plus,
  Pencil,
} from "lucide-react";
import { Empty, Modal, Select, store, State } from "./ui";
import { projects } from "../src/data/projects";
import { formatINR as money } from "../src/data/estimate";
import { catalog } from "./data";
import Frame from "./Frame";
import { Metrics, Chart } from "./Chart";
import flags from "../server/flags.json";
const nav = [
  ["Analytics", ChartPie],
  ["Clients", Users],
  ["Services", Layers],
  ["Products", Boxes],
  ["Projects", Briefcase],
  ["Enquiries", Inbox],
  ["Quotations", ScrollText],
  ["Invoices", ReceiptText],
  ["Payments", Wallet],
  ["Support", Ticket],
  ["Pricing", SlidersHorizontal],
  ["Features", Settings],
];
const seed = {
  Clients: [
    "Active,Archived",
    "Indigo Goods",
    "Amber Workshop",
    "Willow & Co.",
  ],
  Services: ["Consultation,Available,Planned", ...catalog.map((x) => x.name)],
  Products: ["Review,Visible,Hidden", ...projects.map((x) => x.name)],
  Projects: [
    "In progress,Completed,On hold",
    "Indigo storefront",
    "Willow booking site",
  ],
  Enquiries: ["New,Contacted,Closed", "Amber Workshop • Product photography"],
  Quotations: ["Pending,Approved,Declined", ["Workshop catalog", 24000]],
  Invoices: [
    "Pending,Paid,Cancelled",
    ["INV-1024 • Indigo", 48000],
    ["INV-1023 • Willow", 32000, 1],
  ],
  Payments: ["Paid,Refunded,Cancelled", ["Demo receipt • Willow", 32000]],
  Support: ["Open,Resolved", "Indigo • Gift wrapping"],
  Pricing: [
    "Draft,Active",
    ["Demo landing page", 5000],
    ["Demo dashboard", 21000],
  ],
  Features: ["Off,Preview only", ...Object.keys(flags)],
};
const base = Object.fromEntries(
  Object.entries(seed).map(([k, [s, ...rows]]) => [
    k,
    rows.map((x) =>
      typeof x === "string"
        ? { name: x, status: s.split(",")[0] }
        : { name: x[0], amount: x[1], status: s.split(",")[x[2] || 0] },
    ),
  ]),
);
export default function Admin() {
  const [d, save] = store("admin", base),
    [page, setPage] = useState("Analytics"),
    [edit, set] = useState(null),
    [q, search] = useState(""),
    [filter, choose] = useState("All"),
    [limit, more] = useState(12);
  const go = (k) => {
    setPage(k);
    search("");
    choose("All");
    more(12);
    set(null);
  };
  const options = seed[page]?.[0].split(","),
    rows = d[page]?.filter(
      (x) =>
        x.name.toLowerCase().includes(q.toLowerCase()) &&
        (filter === "All" || x.status === filter),
    ),
    amount = ["Invoices", "Payments", "Pricing", "Quotations"].includes(page);
  const sum = (k, s) =>
    d[k].reduce((a, x) => a + (x.status === s ? x.amount : 0), 0);
  const paid = sum("Payments", "Paid"),
    due = sum("Invoices", "Pending");
  return (
    <Frame
      admin
      nav={nav}
      page={page}
      go={go}
      reset={() => {
        save(base);
        go("Analytics");
      }}
    >
      <div className="between head">
        <div>
          <h1>{page}</h1>
          <p>
            Local admin sandbox · Edits affect this preview only. Use fictional
            data.
          </p>
        </div>
        {options && page !== "Features" && (
          <button className="primary" onClick={() => set({})}>
            <Plus />
            Add record
          </button>
        )}
      </div>
      {!options ? (
        <>
          <Metrics
            items={[
              ["Clients", d.Clients.length, Users],
              ["Projects", d.Projects.length, Briefcase],
              ["Demo paid", money(paid), Wallet],
              ["Pending", money(due), ReceiptText],
            ]}
          />
          <div className="overview">
            <div className="card stack">
              <h2>Work queue</h2>
              {["Enquiries", "Quotations", "Invoices", "Support"].map((k) => (
                <button
                  className="outline between"
                  key={k}
                  onClick={() => go(k)}
                >
                  {k}
                  <span>
                    {
                      d[k].filter((x) => x.status === seed[k][0].split(",")[0])
                        .length
                    }{" "}
                    {seed[k][0].split(",")[0]}
                  </span>
                </button>
              ))}
            </div>
            <Chart paid={paid} due={due} />
          </div>
        </>
      ) : (
        <>
          <div className="row wrap">
            <input
              type="search"
              aria-label="Search records"
              placeholder="Search records"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
            <Select
              label="Status"
              value={filter}
              items={["All", ...options]}
              onChange={choose}
            />
          </div>
          <section className="card stack">
            <h2>{rows.length} sample records</h2>
            {!rows.length && <Empty />}
            {rows.slice(0, limit).map((x) => (
              <div className="between item" key={d[page].indexOf(x)}>
                <b>{x.name}</b>
                <div className="row wrap">
                  {amount && money(x.amount)}
                  <State>{x.status}</State>
                  <button className="text" onClick={() => set(x)}>
                    <Pencil />
                    Edit
                  </button>
                </div>
              </div>
            ))}
            {rows.length > limit && (
              <button className="outline" onClick={() => more(limit + 12)}>
                Show more
              </button>
            )}
          </section>
          {edit && (
            <Modal
              title={"Manage " + page.toLowerCase()}
              close={() => set(null)}
            >
              <form
                className="stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  let x = Object.fromEntries(new FormData(e.target));
                  x.name = x.name.trim();
                  if (amount) x.amount = Number(x.amount);
                  save({
                    ...d,
                    [page]: [x, ...d[page].filter((r) => r !== edit)],
                  });
                  go(page);
                }}
              >
                <label>
                  Label
                  <input
                    name="name"
                    required
                    pattern=".*\S.*"
                    maxLength="90"
                    defaultValue={edit.name}
                    readOnly={page === "Features"}
                  />
                </label>
                {amount && (
                  <label>
                    Demo amount (INR)
                    <input
                      name="amount"
                      type="number"
                      min="1"
                      max="99999999"
                      required
                      defaultValue={edit.amount}
                    />
                  </label>
                )}
                <label>
                  Status
                  <select name="status" defaultValue={edit.status}>
                    {options.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <button className="primary">Save demo record</button>
              </form>
            </Modal>
          )}
        </>
      )}
    </Frame>
  );
}
