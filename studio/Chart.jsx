import React, { useState } from "react";
import { Select } from "./ui";
import { formatINR as money } from "../src/data/estimate";
export function Spark({ idx }) {
  const line = [
    "0,32 12,26 20,28 34,14 46,19 56,12 69,14 84,3",
    "0,32 14,31 24,21 35,23 44,15 55,19 73,5 84,8",
    "0,31 12,24 22,26 36,12 48,18 55,14 68,20 84,5",
    "0,18 10,22 23,10 35,18 45,12 63,21 71,18 84,27",
  ][idx];
  return (
    <svg className="spark" viewBox="0 0 86 40" aria-hidden="true">
      <defs>
        <linearGradient id={"s" + idx} x2="0" y2="1">
          <stop stopColor="currentColor" stopOpacity=".22" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={line + " 84,40 0,40"} fill={"url(#s" + idx + ")"} />
      <polyline
        points={line}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function Metrics({ items }) {
  return (
    <div className="metrics">
      {items.map(([n, v, I], i) => (
        <div className={"card metric tone" + i} key={n}>
          <div className="row">
            <i>
              <I />
            </i>
            {n}
          </div>
          <div className="between">
            <strong>{v}</strong>
            <Spark idx={i} />
          </div>
        </div>
      ))}
    </div>
  );
}
export function Chart({ paid, due }) {
  const [mode, set] = useState("Payments"),
    [pick, choose] = useState(0);
  const rows =
    mode === "Payments"
      ? [
          ["Paid", paid],
          ["Outstanding", due],
        ]
      : [
          ["Outstanding", due],
          ["Paid", paid],
        ];
  const sum = paid + due || 1;
  return (
    <section className="card stack chart">
      <div className="between">
        <h2>Financial overview</h2>
        <Select
          label="Chart focus"
          value={mode}
          onChange={(v) => {
            set(v);
            choose(0);
          }}
          items={["Payments", "Balances"]}
        />
      </div>
      <div className="ring" style={{ "--arc": (paid / sum) * 360 + "deg" }}>
        <div>
          <strong>{Math.round((rows[pick][1] / sum) * 100)}%</strong>
          <small>{rows[pick][0]}</small>
        </div>
      </div>
      <div>
        {rows.map(([n, v], i) => (
          <button
            key={n}
            className="between legend"
            aria-pressed={pick === i}
            onClick={() => choose(i)}
          >
            <span>
              <em
                style={{ background: n === "Paid" ? "#5260ef" : "#ffb75e" }}
              />
              {n}
            </span>
            <b>{money(v)}</b>
          </button>
        ))}
      </div>
    </section>
  );
}
