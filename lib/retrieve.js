// BM25 keyword search over the repo index: the same scoring PolicyLens uses for its keyword half.
// Small corpus, so it runs in memory on the server in a millisecond or two; no vector database needed.
import index from "./repo-index.json";

const STOP = new Set(
  "a an and are as at be by can do does for from has have he his how i if in is it its me my of on or our so that the their them then there these this to was what when where which who why will with you your about into using use used".split(" ")
);

// A very light stemmer, so "injection", "injected" and "injects" all become "inject".
const SUFFIXES = ["ations", "ation", "ions", "ion", "ing", "ers", "ies", "ed", "er", "es", "ly", "s"];
function stem(t) {
  if (t.length < 5) return t;
  for (const s of SUFFIXES) if (t.endsWith(s) && t.length - s.length >= 4) return s === "ies" ? t.slice(0, -3) + "y" : t.slice(0, -s.length);
  return t;
}

// Lowercase words; also split snake_case and camelCase so "check_eligibility" matches "eligibility".
export function tokenize(text) {
  return text
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .map(stem);
}

const K1 = 1.2;
const B = 0.75;
const docs = index.chunks.map((c) => {
  const tokens = tokenize(`${c.repo} ${c.path} ${c.title} ${c.title} ${c.text}`); // title counts twice
  const tf = new Map();
  for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
  return { c, tf, len: tokens.length };
});
const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(docs.length, 1);
const df = new Map();
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);
const idf = (t) => Math.log(1 + (docs.length - (df.get(t) || 0) + 0.5) / ((df.get(t) || 0) + 0.5));

// Top chunks for a question, at most `maxChars` of text in total, READMEs slightly preferred
// (they explain decisions; code shows how).
export function search(query, { k = 5, maxChars = 5000 } = {}) {
  // A few words that a visitor uses but the README phrases differently (after stemming).
  const SYNONYMS = { inject: ["untrust", "instruct"], privacy: ["pii", "mask", "minimis"], security: ["untrust", "privilege"] };
  const base = tokenize(query);
  const terms = [...new Set(base.flatMap((t) => [t, ...(SYNONYMS[t] || [])]))];
  // If the question names a project, prefer that project's files.
  const q = query.toLowerCase().replace(/[\s-]/g, "");
  const named = new Set(index.chunks.map((c) => c.repo).filter((r) => q.includes(r.toLowerCase().replace(/-/g, ""))));
  if (!terms.length || !docs.length) return [];
  const scored = docs
    .map((d) => {
      let s = 0;
      for (const t of terms) {
        const f = d.tf.get(t);
        if (f) s += idf(t) * ((f * (K1 + 1)) / (f + K1 * (1 - B + (B * d.len) / avgLen)));
      }
      if (d.c.path.endsWith(".md")) s *= 1.15;
      if (named.size && !named.has(d.c.repo)) s *= 0.5;
      return { s, c: d.c };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  const out = [];
  let used = 0;
  for (const { c } of scored) {
    if (out.length >= k) break;
    if (used + c.text.length > maxChars) continue;
    out.push(c);
    used += c.text.length;
  }
  return out;
}

export const indexBuilt = index.built;
