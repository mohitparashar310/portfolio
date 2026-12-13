// Builds lib/repo-index.json: chunks of my project READMEs and main code files, pulled from GitHub on
// every build (Vercel runs this before `next build`), so the assistant always knows the latest code.
//
// Only the files listed below are fetched, from public repos: never tests, data, logs or env files.
// If GitHub can't be reached, the last committed index is kept and the build carries on.
import { writeFileSync, existsSync } from "node:fs";

const OWNER = "mohitparashar310";
const BRANCH = "main";
const REPOS = [
  {
    repo: "LoanDesk",
    files: ["README.md", "policy.py", "pipeline.py", "chat.py", "extract.py", "verify.py", "memo.py",
            "ledger_server.py", "schemas.py", "audit.py", "eval_pipeline.py", "eval_extract.py", "app.py"],
  },
  {
    repo: "PolicyLens",
    files: ["README.md", "ask.py", "search.py", "bm25.py", "eval.py", "eval_followup.py", "Chunk.py",
            "parse_pdf.py", "index.py", "api.py"],
  },
  { repo: "statement-insight", files: ["README.md", "statement_core.py", "app.py"] },
];
const MAX_CHARS = 1800; // per chunk: big enough for a whole function, small enough to stay focused
const OUT = new URL("../lib/repo-index.json", import.meta.url);

const slug = (h) => h.toLowerCase().replace(/[^\w\s-]/g, "").trim().replace(/\s+/g, "-");

// Split text that is still too long at blank lines, then at line ends, so no chunk passes MAX_CHARS.
function split(text, startLine) {
  if (text.length <= MAX_CHARS) return [{ text, line: startLine }];
  const out = [];
  let buf = [], len = 0, line = startLine, bufStart = startLine;
  for (const l of text.split("\n")) {
    if (len + l.length > MAX_CHARS && buf.length) {
      out.push({ text: buf.join("\n"), line: bufStart });
      buf = []; len = 0; bufStart = line;
    }
    buf.push(l); len += l.length + 1; line++;
  }
  if (buf.join("").trim()) out.push({ text: buf.join("\n"), line: bufStart });
  return out;
}

// Markdown: one chunk per ## / ### section, titled by its heading, linked to the heading's anchor.
function chunkMarkdown(md) {
  const parts = [];
  let title = "Overview", start = 1, buf = [];
  md.split("\n").forEach((l, i) => {
    const h = l.match(/^#{1,3}\s+(.*)/);
    if (h && buf.join("").trim()) {
      parts.push({ title, text: buf.join("\n"), line: start, anchor: title === "Overview" ? "" : slug(title) });
      buf = [];
    }
    if (h) { title = h[1].replace(/[*`]/g, "").trim(); start = i + 1; }
    buf.push(l);
  });
  if (buf.join("").trim()) parts.push({ title, text: buf.join("\n"), line: start, anchor: title === "Overview" ? "" : slug(title) });
  return parts.flatMap((p) => split(p.text, p.line).map((s, k) => ({ ...p, ...s, title: k ? `${p.title} (cont.)` : p.title })));
}

// Python: the module docstring and imports, then one chunk per top-level def or class, linked to its line.
function chunkPython(src) {
  const lines = src.split("\n");
  const starts = [];
  lines.forEach((l, i) => {
    const m = l.match(/^(?:async\s+)?(def|class)\s+(\w+)/);
    if (m) {
      let s = i; // pull decorators and comments directly above into the chunk
      while (s > 0 && /^(@|#)/.test(lines[s - 1])) s--;
      starts.push({ at: s, title: `${m[1]} ${m[2]}` });
    }
  });
  const parts = [];
  const head = lines.slice(0, starts[0]?.at ?? lines.length).join("\n");
  if (head.trim()) parts.push({ title: "module overview", text: head, line: 1 });
  starts.forEach((s, i) => {
    const end = starts[i + 1]?.at ?? lines.length;
    parts.push({ title: s.title, text: lines.slice(s.at, end).join("\n").trimEnd(), line: s.at + 1 });
  });
  return parts.flatMap((p) => split(p.text, p.line).map((s, k) => ({ ...p, ...s, title: k ? `${p.title} (cont.)` : p.title })));
}

async function main() {
  const chunks = [];
  for (const { repo, files } of REPOS) {
    for (const path of files) {
      const res = await fetch(`https://raw.githubusercontent.com/${OWNER}/${repo}/${BRANCH}/${path}`);
      if (!res.ok) {
        console.warn(`  skipped ${repo}/${path}: HTTP ${res.status}`);
        continue;
      }
      const text = await res.text();
      const parts = path.endsWith(".md") ? chunkMarkdown(text) : chunkPython(text);
      for (const p of parts) {
        if (!p.text.trim()) continue;
        const blob = `https://github.com/${OWNER}/${repo}/blob/${BRANCH}/${path}`;
        chunks.push({
          repo,
          path,
          title: p.title,
          url: path.endsWith(".md") ? (p.anchor ? `${blob}#${p.anchor}` : blob) : `${blob}#L${p.line}`,
          text: p.text,
        });
      }
    }
  }
  if (!chunks.length) throw new Error("nothing fetched");
  writeFileSync(OUT, JSON.stringify({ built: new Date().toISOString(), chunks }));
  console.log(`repo index: ${chunks.length} chunks from ${REPOS.length} repos`);
}

main().catch((e) => {
  if (existsSync(OUT)) console.warn(`repo index: GitHub unreachable (${e.message}); keeping the committed index`);
  else {
    writeFileSync(OUT, JSON.stringify({ built: null, chunks: [] }));
    console.warn(`repo index: GitHub unreachable (${e.message}); the assistant will use the page content only`);
  }
});
