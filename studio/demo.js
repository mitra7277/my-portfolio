export const notice =
  "Interactive Demo — No real transactions or client records.";
export const samples = [
  ["Storefront redesign", 48000],
  ["Analytics dashboard", 32000],
  ["Brand guidelines", 12000],
  ["Booking website", 24000],
  ["Support assistant", 18000],
];
export const phases = [
  "Brief approved",
  "Design review",
  "Development",
  "Quality checks",
  "Delivery",
];
export const initial = {
  name: "Aarav",
  company: "Indigo Goods",
  alerts: true,
  projects: [
    {
      n: 0,
      step: 3,
      due: "18 Feb 2027",
      start: "2027-01-11",
      brief:
        "Mobile-first catalog, size filters, product detail pages and a simplified checkout preview.",
      file: "Storefront concepts",
      note: "Indigo Goods • Spring collection",
    },
    {
      n: 1,
      step: 2,
      due: "03 Mar 2027",
      start: "2027-01-20",
      brief:
        "Show revenue, order volume and monthly growth with filterable reports.",
      file: "Metrics specification",
      note: "Revenue in INR • Orders by channel • Monthly comparison",
    },
    {
      n: 2,
      step: 5,
      due: "12 Dec 2026",
      start: "2026-11-03",
      brief: "Define logo use, typography and accessible brand colors.",
      file: "Brand palette",
      note: "Indigo #4655ED • Ink #101B39 • Mist #F4F6FB",
    },
  ],
  invoices: [
    { id: "INV-1024", n: 0, paid: 24000, date: "11 Jan 2027" },
    { id: "INV-1023", n: 1, paid: 16000, date: "20 Jan 2027" },
    { id: "INV-1022", n: 2, paid: 12000, date: "12 Dec 2026" },
  ],
  payments: [
    {
      id: "REC-203",
      invoice: "INV-1023",
      amount: 16000,
      kind: "Advance",
      date: "20 Jan 2027",
    },
    {
      id: "REC-202",
      invoice: "INV-1024",
      amount: 24000,
      kind: "Advance",
      date: "11 Jan 2027",
    },
    {
      id: "REC-201",
      invoice: "INV-1022",
      amount: 12000,
      kind: "Full",
      date: "12 Dec 2026",
    },
  ],
  tickets: [
    {
      title: "Add a gift wrapping option",
      type: "Storefront redesign",
      status: "Open",
    },
  ],
  messages: [
    [
      "Mira • Design",
      "The new storefront concepts are ready in Files. Which layout works best for the spring collection?",
    ],
    ["You", "The wide hero works well. Let’s keep the filters visible."],
  ],
  notes: [
    "New concepts uploaded for Storefront redesign",
    "Demo advance recorded on INV-1023",
    "Analytics brief approved",
  ],
  read: false,
  quotes: [{ n: 3, id: "Q-701" }],
};
export const total = (i) => samples[i.n][1];
export const balance = (i) => total(i) - i.paid;
export const status = (i) =>
  !balance(i) ? "Paid" : i.paid ? "Partial" : "Pending";
export const installment = (i, k) =>
  Math.min(
    balance(i),
    k === "Full" ? total(i) : total(i) * (k === "Advance" ? 0.5 : 0.25),
  );
export function pay(d, id, kind, expected, ref, date) {
  const i = d.invoices.find((x) => x.id === id);
  if (
    !i ||
    i.paid !== expected ||
    !balance(i) ||
    d.payments.some((p) => p.id === ref) ||
    !["Advance", "Milestone", "Full"].includes(kind) ||
    (kind === "Advance" && i.paid)
  )
    return d;
  const amount = installment(i, kind);
  return {
    ...d,
    invoices: d.invoices.map((x) =>
      x === i ? { ...i, paid: i.paid + amount } : x,
    ),
    payments: [{ id: ref, invoice: id, amount, kind, date }, ...d.payments],
  };
}
