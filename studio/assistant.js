import { catalog, industries, slug } from "./data.js";
// Intentionally no network provider or credentials. Future integrations require a separate review.
export const assistantConfig = Object.freeze({
  aiResponses: false,
  provider: null,
});
const aliases = {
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
    "i my want need me the to is or for a and of in an what how you can do please ka ki ko ke hai hain chahiye mujhe mera meri liye karna banana बनाना मुझे के लिए की का चाहिए है और service services",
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
export function respond(input, prev = {}) {
  const w = words(input.slice(0, 250)),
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
  const terms = [
    ...new Set(w.filter((k) => !skip.has(k) && k.length > 1)),
  ].slice(0, 14);
  const industry = topics.findIndex((arr) =>
    arr.some((y) => terms.some((k) => k === y || near(k, y))),
  );
  const exact = input.trim().toLowerCase();
  const ranked = index
    .map(({ x, t, c }) => ({
      x,
      score:
        x.name.toLowerCase() === exact
          ? 999
          : terms.reduce(
              (s, k) =>
                s +
                (t.includes(k)
                  ? 10
                  : c.includes(k)
                    ? 4
                    : t.some((y) => near(k, y))
                      ? 5
                      : 0),
              0,
            ),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score);
  const follow =
    price ||
    demo ||
    w.some((x) => ["more", "other", "details", "aur", "और"].includes(x));
  const reuse = follow && industry < 0 && (!ranked.length || (terms.length === 1 && price));
  const j = reuse ? (prev.j ?? -1) : industry;
  const ids = reuse ? prev.ids || [] : ranked.slice(0, 3).map((r) => r.x.id);
  const items = ids
    .map((id) => catalog.find((x) => x.id === id))
    .filter(Boolean);
  return {
    items,
    ids,
    j,
    price,
    demo,
    tool: j >= 0 ? "/industries/" + slug(industries[j]) : "/khata-saathi",
    unknown: !items.length && j < 0 && !demo && !price,
  };
}
