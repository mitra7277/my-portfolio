import { catalog, industries, slug } from "./data.js";
// Intentionally no network provider or credentials. Future integrations require a separate review.
export const assistantConfig = Object.freeze({
  aiResponses: false,
  provider: null,
});
import { projects } from "../src/data/projects.js";
const aliases = {
  inventory: "stock",
  inventry: "stock",
  inventori: "stock",
  stocks: "stock",
  goods: "stock",
  samaan: "stock",
  saman: "stock",
  maal: "stock",
  rashan: "kirana",
  ration: "kirana",
  kiraana: "kirana",
  grocery: "kirana",
  groceries: "kirana",
  राशन: "kirana",
  किराने: "kirana",
  किराणा: "kirana",
  सामान: "stock",
  माल: "stock",
  इन्वेंटरी: "stock",
  इन्वेंट्री: "stock",
  इनवेंटरी: "stock",
  भंडार: "stock",
  हिसाब: "ledger",
  अपॉइंटमेंट: "appointment",
  शुल्क: "fee",
  सदस्यता: "membership",
  भुगतान: "payment",
  रेस्तरां: "restaurant",
  मकान: "property",
  खाता: "khata",
  बही: "ledger",
  बिजनेस: "business",
  पढ़ाई: "tuition",
  ट्यूशन: "tuition",
  खर्चे: "expense",
  grocer: "kirana",
  appointments: "appointment",
  bookings: "booking",
  saloon: "salon",
  parlor: "parlour",
  ecommerce: "commerce",
  expenses: "expense",
  websites: "website",
  reports: "report",
  khatasathi: "khatasaathi",

  वेबसाइट: "website",
  साइट: "website",
  websitebanana: "website",
  दुकान: "shop",
  dukan: "shop",
  dukaan: "shop",
  किराना: "kirana",
  स्टॉक: "stock",
  स्टोर: "store",
  बिक्री: "sales",
  सैलून: "salon",
  पार्लर: "parlour",
  बुकिंग: "booking",
  अपॉइंटमेंट: "booking",
  फीस: "fee",
  कोचिंग: "coaching",
  जिम: "gym",
  क्लिनिक: "clinic",
  खाना: "food",
  मरम्मत: "repair",
  शादी: "event",
  प्रॉपर्टी: "property",
  खर्च: "expense",
  नौकरी: "job",
  रिज्यूमे: "resume",
  लोगो: "logo",
  डिजाइन: "design",
  डिज़ाइन: "design",
  मार्केटिंग: "marketing",
  डेटा: "data",
  ऐप: "app",
  रिपोर्ट: "report",
  कीमत: "price",
  लागत: "price",
  बजट: "budget",
  खर्चा: "price",
  दाम: "price",
  कितना: "price",
  डेमो: "demo",
  खातासाथी: "khata",
  kitna: "price",
  kitne: "price",
  kharcha: "price",
  paisa: "price",
  daam: "price",
  naukri: "job",
  hisaab: "expense",
  padhai: "tuition",
  khana: "food",
  fees: "fee",
  bechna: "selling",
  onlinebusiness: "commerce",
};
const words = (s) =>
  (
    s
      .normalize("NFKC")
      .toLowerCase()
      .match(/[\p{L}\p{M}\d]+/gu) || []
  ).map((x) => aliases[x] || x);
const skip = new Set(
  words(
    "i my want need me the to is or for a and of in an what how you can do please ka ki ko ke hai hain chahiye mujhe mera meri liye karna banana बनाना मुझे के लिए की का चाहिए है और service services management manage managing track tracking system solution solutions tool tools software online business help looking would like build create with बनानी रखना प्रबंधन कैसे चाहिए मुझे hai hai apni apne wala wali karo banao please price pricing cost quote budget demo prototype",
  ),
);
const index = catalog.map((x) => ({
  x,
  t: words(x.name),
  c: words(x.category),
}));
const topics = [
  "salon parlour appointment",
  "kirana retail shop stock grocery",
  "tuition coaching fee",
  "gym fitness membership",
  "clinic health hospital",
  "food restaurant kitchen",
  "repair mechanic",
  "beauty event wedding",
  "property estate",
  "expense ledger",
  "website websites",
  "job career resume",
].map(words);
function near(a, b) {
  if (a.length < 4 || Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) return near(b, a);
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  return (
    a.slice(i + 1) === b.slice(i + 1) ||
    a.slice(i) === b.slice(i + 1) ||
    a.slice(i) === b[i + 1] + b[i] + b.slice(i + 2)
  );
}

const rules = [
  [/stock|kirana|retail|grocery/, 1, ["02-09", "02-05", "02-01"]],
  [/salon|parlour|appointment/, 0, ["01-09", "01-01"]],
  [/tuition|coaching|fee/, 2, ["01-06", "02-09"]],
  [/gym|membership|fitness/, 3, ["01-10", "01-09"]],
  [/clinic|health|hospital/, 4, ["01-09", "01-01"]],
  [/food|restaurant|kitchen/, 5, ["01-01", "01-09"]],
  [/repair|mechanic/, 6, ["01-09"]],
  [/event|beauty|wedding/, 7, ["01-09", "01-03"]],
  [/property|estate/, 8, ["01-08", "02-07"]],
  [/expense|ledger/, 9, ["02-09"]],
  [/career|job|resume/, 11, ["01-07", "01-03"]],
];
const products = projects.map((x) => ({
  name: x.name,
  path: "/projects/" + x.slug,
  keys: words(x.name + " " + x.category),
}));
products.push({
  name: "KhataSaathi",
  path: "/khata-saathi",
  keys: ["khata", "khatasaathi"],
});
export function discover(input) {
  const exact = input.trim().toLowerCase();
  const raw = words(exact.slice(0, 250)).map((k) =>
    k.length >= 6 && !skip.has(k)
      ? aliases[Object.keys(aliases).find((y) => near(k, y))] || k
      : k,
  );
  const terms = [
    ...new Set(raw.filter((k) => k.length > 1 && !skip.has(k))),
  ].slice(0, 14);
  const match = (a, b) => a === b || near(a, b);
  const rule = rules.find(([pattern]) =>
    terms.some((k) => pattern.source.split("|").some((y) => match(k, y))),
  );
  const j =
    rule?.[1] ??
    topics.findIndex((arr) => arr.some((y) => terms.some((k) => match(k, y))));
  const direct = catalog.filter((x) => x.name.toLowerCase() === exact);
  const preferred = rule?.[2] || [];
  const ranked = index
    .map(({ x, t, c }) => {
      const pos = preferred.indexOf(x.id);
      const score = terms.reduce(
        (a, k) =>
          a +
          (t.includes(k)
            ? 12
            : t.some((y) => near(k, y))
              ? 8
              : c.includes(k)
                ? 5
                : 0),
        0,
      );
      return { x, score: pos < 0 ? score : score + 24 - pos * 2 };
    })
    .sort((a, b) => b.score - a.score);
  const cutoff = Math.max(5, ranked[0].score * 0.5);
  const services = direct.length
    ? direct
    : ranked.filter((r) => r.score >= cutoff).map((r) => r.x);
  const links = [];
  if (j >= 0 && !direct.length)
    links.push({
      name: "KhataSaathi · " + industries[j],
      path: "/industries/" + slug(industries[j]),
      demo: true,
    });
  if (raw.includes("khatasaathi") || raw.includes("khata"))
    links.push(products.at(-1));
  for (const p of direct.length ? [] : products.slice(0, -1)) {
    const tokens = words(p.name);
    if (
      exact === p.name.toLowerCase() ||
      terms.some((k) => tokens.some((y) => match(k, y))) ||
      (terms.length > 0 && terms.every((k) => p.keys.includes(k)))
    )
      links.push(p);
  }
  return { services, links, j, terms };
}
export function respond(input, prev = {}) {
  const w = words(input),
    price = w.some((k) =>
      [
        "price",
        "cost",
        "quote",
        "budget",
        "pricing",
        "rate",
        "charges",
      ].includes(k),
    ),
    demo = w.some((k) =>
      ["demo", "khata", "khatasaathi", "prototype"].includes(k),
    );
  const result = discover(input);
  const reuse =
    (price ||
      demo ||
      w.some((k) => ["more", "details", "aur", "और"].includes(k))) &&
    !result.services.length &&
    result.j < 0;
  const ids = reuse
    ? prev.ids || []
    : result.services.slice(0, 3).map((x) => x.id);
  const j = reuse ? (prev.j ?? -1) : result.j;
  const items = ids
    .map((id) => catalog.find((x) => x.id === id))
    .filter(Boolean);
  const links = result.links
    .filter((x) => !x.demo && x.path != "/khata-saathi")
    .slice(0, 3);
  return {
    items,
    links,
    ids,
    j,
    price,
    demo,
    tool: j >= 0 ? "/industries/" + slug(industries[j]) : "/khata-saathi",
    unknown: !items.length && !links.length && j < 0 && !demo && !price,
  };
}
