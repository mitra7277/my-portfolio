import React, { useState } from "react";
import { needs, industries, whatsapp, businessNumber } from "./data";
import { Check, RotateCcw, Leaf, ArrowUpRight } from "lucide-react";
import { store, State } from "./ui";
export const tools = [
  [
    "Appointment book",
    "Confirm salon slots and track open times.",
    "Reserved",
    "10 am · Styling",
    "12 pm · Haircut",
    "4 pm · Styling",
  ],
  [
    "Stock checklist",
    "Mark items that need replenishment.",
    "Reorder",
    "Rice · 3 bags",
    "Tea · 5 packs",
    "Soap · 8 bars",
  ],
  [
    "Fee tracker",
    "Check which sample batches have settled fees.",
    "Paid",
    "Batch A · ₹900",
    "Batch B · ₹700",
    "Batch C · ₹800",
  ],
  [
    "Memberships",
    "Track membership renewals.",
    "Renewed",
    "Pass 032",
    "Pass 108",
    "Pass 211",
  ],
  [
    "Slot planner",
    "Manage capacity without patient details.",
    "Booked",
    "09:30",
    "10:15",
    "13:30",
  ],
  [
    "Kitchen board",
    "Move orders to pickup.",
    "Ready",
    "Order 15 · Dosa",
    "Order 16 · Tea",
    "Order 17 · Thali",
  ],
  [
    "Repair queue",
    "Check jobs ready for handover.",
    "Done",
    "Job 11 · Screen",
    "Job 12 · Fan",
    "Job 13 · Battery",
  ],
  [
    "Event planner",
    "Track vendor confirmations.",
    "Confirmed",
    "Florist",
    "Lighting",
    "Stylist",
  ],
  [
    "Viewing planner",
    "Organize property visits.",
    "Scheduled",
    "Studio 12",
    "Flat 4B",
    "Villa 9",
  ],
  [
    "Expense review",
    "Review sample operating costs.",
    "Reviewed",
    "Hosting · ₹500",
    "Transit · ₹350",
    "Print · ₹150",
  ],
  [
    "Launch list",
    "Check readiness before publishing.",
    "Checked",
    "Mobile layout",
    "Contact links",
    "Page titles",
  ],
  [
    "Job tracker",
    "Manage application status.",
    "Applied",
    "UI developer",
    "Data analyst",
    "QA intern",
  ],
];
export default function Khata({ index: j, brief }) {
  const [title, summary, action, ...rows] = tools[j];
  const [checked, set] = store("khata" + j, [0]),
    [filter, choose] = useState(false);
  return (
    <div className="stack">
      <h1>{industries[j]}</h1>
      <div className="khata between">
        <div className="stack">
          <div className="row">
            <Leaf /> KhataSaathi · Interactive prototype
          </div>
          <h2>{title}</h2>
          <p>
            {summary} Mobile-friendly demo with fictional data. No reminders,
            bookings or payments are sent.
          </p>
          <strong>Original tool · Consultation Only</strong>
          <a
            className="primary"
            href={
              "/contact?topic=" + encodeURIComponent("KhataSaathi " + title)
            }
          >
            Customize for my business <ArrowUpRight />
          </a>
          <a
            href={whatsapp(
              businessNumber,
              "KhataSaathi • " + title + " for " + industries[j] + "\n" + brief,
            )}
          >
            Discuss on WhatsApp ↗
          </a>
        </div>
        <div className="card stack">
          <div className="between">
            <b>
              Demo · {checked.length} / {rows.length} {action}
            </b>
            <button
              className="text"
              onClick={() => {
                set([0]);
                choose(false);
              }}
            >
              <RotateCcw />
              Reset
            </button>
          </div>
          <progress
            value={checked.length}
            max={rows.length}
            aria-label={action}
          />
          <label className="row">
            <input
              type="checkbox"
              checked={filter}
              onChange={() => choose(!filter)}
            />
            Pending only
          </label>
          {rows.map((r, n) =>
            filter && checked.includes(n) ? null : (
              <button
                key={r}
                className="outline between"
                aria-pressed={checked.includes(n)}
                onClick={() =>
                  set(
                    checked.includes(n)
                      ? checked.filter((a) => a !== n)
                      : [...checked, n],
                  )
                }
              >
                {r} <State>{checked.includes(n) ? action : "Pending"}</State>
              </button>
            ),
          )}
          {filter && checked.length === 3 && <p>All done.</p>}
        </div>
      </div>
    </div>
  );
}
