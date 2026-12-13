# Mohit Parashar · portfolio

Next.js 16 · Tailwind CSS 4 · Motion · Lenis · cmdk · Groq

- **Animated pipeline hero:** a real question flows through PolicyLens or LoanDesk, step by step.
- **Ask Mohit:** an AI assistant that answers only from this site's content and links each answer to its source section. The Groq key stays on the server (`app/api/ask/route.js`).
- **Ctrl/⌘ K** command menu, dark and light themes, smooth scrolling, interactive experience records.

All text lives in `app/content.js`; the assistant's knowledge is built from it in `lib/knowledge.js`.

## Run locally

```bash
npm install
set GROQ_API_KEY=your_key        # Windows cmd; the chat works without it, it just says it isn't set up
npm run dev                      # http://localhost:3000
```

## Deploy (Vercel)

Push to GitHub. In the Vercel project: **Settings → Environment Variables → add `GROQ_API_KEY`**, then redeploy.
Optional: `GROQ_MODEL` (default `openai/gpt-oss-120b`).

## How "Ask Mohit" knows the code

On every build, `scripts/build-index.mjs` (run automatically as `prebuild`) downloads the READMEs and main
code files of LoanDesk, PolicyLens and statement-insight from GitHub, splits them into sections and
functions, and saves them to `lib/repo-index.json`. Tests, data, logs and env files are never fetched: only
the files listed in the script.

For each question, `lib/retrieve.js` finds the 6 best-matching pieces with BM25 keyword search and adds them
to the prompt next to the facts in `lib/knowledge.js`. Answers cite them as `[R1]`, `[R2]`…, which the chat
shows as links to the exact file and line on GitHub.

- Pushed new code to a project? Redeploy the portfolio (or push any change) and the assistant picks it up.
- Added a new file worth explaining? Add its name to the list at the top of `scripts/build-index.mjs`.
- Refresh the index locally: `npm run index`. Commit `lib/repo-index.json` so a build still works if
  GitHub is unreachable.
