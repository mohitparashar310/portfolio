// POST /api/ask  {messages: [{role: "user"|"assistant", content}]}  ->  streamed plain text
// The Groq key stays on the server (Vercel env var GROQ_API_KEY); the browser never sees it.
import { systemPrompt } from "../../../lib/knowledge";
import { search } from "../../../lib/retrieve";

export const runtime = "nodejs";

const BASE = process.env.GROQ_BASE_URL || "https://api.groq.com/openai/v1";
// Groq's free tier limits tokens per minute for each model separately, so when the main model is busy
// (HTTP 429) or unavailable, the question goes to the next model in this list.
const MODELS = [
  process.env.GROQ_MODEL || "openai/gpt-oss-120b",
  ...(process.env.GROQ_FALLBACK_MODELS || "openai/gpt-oss-20b,llama-3.3-70b-versatile").split(","),
]
  .map((m) => m.trim())
  .filter((m, i, all) => m && all.indexOf(m) === i);
const MAX_TURNS = 6; // the last 6 messages are enough context for follow-ups
const MAX_CHARS = 500; // per message
const LIMIT = 20; // requests per visitor per 10 minutes (per server instance)
const WINDOW_MS = 10 * 60 * 1000;
const hits = new Map();

function limited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > LIMIT;
}

const plain = (text, status) => new Response(text, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req) {
  if (!process.env.GROQ_API_KEY) return plain("The assistant isn't set up yet. Please email Mohit instead.", 503);
  const ip = (req.headers.get("x-forwarded-for") || "local").split(",")[0].trim();
  if (limited(ip)) return plain("You've asked a lot of questions in a short time. Please try again in a few minutes.", 429);

  let body;
  try {
    body = await req.json();
  } catch {
    return plain("Send a question as JSON.", 400);
  }
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));
  if (!messages.length || messages.at(-1).role !== "user") return plain("Ask a question first.", 400);

  // Search the repos with the last two questions, so a follow-up like "and how is it tested?" still finds
  // the project it's about.
  const asked = messages.filter((m) => m.role === "user").slice(-2).map((m) => m.content).join(" ");
  const excerpts = search(asked).map((c, i) => ({ ...c, id: `R${i + 1}` }));
  const cited = excerpts.map((e) => ({ id: e.id, label: `${e.repo} · ${e.path} · ${e.title}`, url: e.url }));

  const system = systemPrompt(excerpts);
  let upstream;
  for (const model of MODELS) {
    try {
      upstream = await fetch(`${BASE}/chat/completions`, {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model,
          messages: [{ role: "system", content: system }, ...messages],
          temperature: 0.2,
          max_tokens: 600,
          stream: true,
          ...(model.startsWith("openai/gpt-oss") ? { reasoning_effort: "low" } : {}),
        }),
      });
    } catch {
      upstream = null;
      continue;
    }
    if (upstream.ok && upstream.body) break;
    // 429 busy, 404/400 model retired or unknown, 5xx Groq trouble: try the next model. 401 = bad key: stop.
    if (upstream.status === 401) break;
  }
  if (!upstream) return plain("The assistant couldn't be reached. Please try again in a moment.", 502);
  if (!upstream.ok || !upstream.body) {
    const busy = upstream.status === 429;
    return plain(busy ? "The assistant is busy right now. Please try again in a minute." : "The assistant hit an error. Please try again.", busy ? 429 : 502);
  }

  // Groq streams OpenAI-style server-sent events; pass on only the answer text.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const reader = upstream.body.getReader();
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop();
          for (const line of lines) {
            const data = line.trim().replace(/^data:\s*/, "");
            if (!data || data === "[DONE]" || !line.trim().startsWith("data:")) continue;
            try {
              const text = JSON.parse(data).choices?.[0]?.delta?.content;
              if (text) controller.enqueue(encoder.encode(text));
            } catch {
              /* a partial or non-JSON line: skip it */
            }
          }
        }
      } finally {
        controller.close();
      }
    },
  });
  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      // Which repo excerpts the [R1], [R2]… tags refer to, so the chat can link each one to GitHub.
      "X-Sources": encodeURIComponent(JSON.stringify(cited)),
    },
  });
}
