// Everything on the site lives here, so you can edit text without touching the layout.

export const person = {
  name: "Mohit Parashar",
  role: "AI Engineer",
  location: "Pune, India",
  intro:
    "Curious builder who spends most of the time turning ideas into AI products: RAG systems that answer from " +
    "documents, agents that complete tasks, MCP servers that connect real tools. I research deeply, take full " +
    "ownership and build AI people can trust.",
  email: "mohitdparashar310@gmail.com",
  github: "https://github.com/mohitparashar310",
  linkedin: "https://www.linkedin.com/in/mohit-parashar-781121262",
};

// The hero: a real question flowing through each system, step by step. Every trace line is what the
// pipeline actually does; the answers are real outputs from the live demos.
export const pipelines = [
  {
    project: "PolicyLens",
    question: "Is knee replacement surgery covered?",
    steps: [
      ["Rewrite", "\u201cknee replacement\u201d \u2192 \u201cjoint replacement surgery\u201d, the policy\u2019s own words"],
      ["Hybrid search", "BM25 + bge vectors, filtered to Optima Restore"],
      ["Rerank", "cross-encoder keeps the 5 most relevant clauses"],
      ["Check", "every number and citation verified against the cited page"],
    ],
    before: "Covered after a ",
    fact: "24-month waiting period",
    after: " for joint replacement surgery.",
    source: "Optima Restore policy wording, pp. 19\u201320",
  },
  {
    project: "LoanDesk",
    question: "Is LD-09 eligible for \u20b95 lakh over 36 months at 14%?",
    steps: [
      ["Extract", "salary slip + bank statement \u2192 strict schema, numbers grounded in the PDF"],
      ["Verify income", "slip matches the salary credits in the bank statement"],
      ["Policy (code)", "CIBIL 748 \u2713 \u00b7 DTI = (26,000 + 17,089) \u00f7 80,000"],
      ["Memo", "LLM explains; code checks every number in it"],
    ],
    before: "Not eligible: debt-to-income is ",
    fact: "53.9%",
    after: ", above the 50% limit.",
    source: "Rule P3, computed in code",
  },
];

export const stats = [
  { value: "9/9", label: "correct loan verdicts on a held-out test, including a prompt-injected document" },
  { value: "71 \u2192 93%", label: "retrieval hit@5 on PolicyLens after hybrid search, reranking and rewriting" },
  { value: "0.44 \u2192 0.89", label: "follow-up retrieval, with no extra LLM call" },
  { value: "28 \u2192 7 s", label: "retrieval time after profiling" },
];

export const availability =
  "Looking for AI Engineer, GenAI Engineer and AI/ML Engineer roles. Based in Pune and open to relocating.";

export const projects = [
  {
    slug: "loandesk",
    name: "LoanDesk",
    summary: "An agentic loan desk for credit officers, where code owns the verdict.",
    body:
      "A credit officer picks a personal-loan application. LoanDesk reads the salary slip and bank statement, " +
      "verifies the income across both, applies a 7-rule credit policy in code, drafts a decision memo whose every " +
      "number is checked, and pauses loans of ₹3 lakh or more for a credit manager. The officer can then ask " +
      "follow-up questions to a chat agent that uses the same tools.",
    checks: [
      ["81 of 81", "fields extracted correctly on a held-out test set"],
      ["9 of 9", "correct verdicts, including a salary slip carrying a hidden prompt injection"],
      ["2.6", "LLM calls per application; one when the credit check fails, since no document is read"],
    ],
    stack: ["LangGraph", "MCP", "Pydantic", "Groq", "pytest", "Streamlit"],
    demo: "https://loandesk-mohit.streamlit.app",
    code: "https://github.com/mohitparashar310/LoanDesk",
    video: "/demos/loandesk.mp4",
    poster: "/demos/loandesk.jpg",
    caption: "Running an application, approving it as a credit manager, then asking a what-if question.",
  },
  {
    slug: "policylens",
    name: "PolicyLens",
    summary: "Chat with your health insurance policy and get the cited page.",
    body:
      "RAG over 11 Indian health insurance policy wordings. It answers in plain words, links every fact to the " +
      "exact page of the PDF, says so when the policy doesn't answer, and understands follow-up questions like " +
      "“and for ICU?”.",
    checks: [
      ["71% → 93%", "strict hit@5 on a hand-built golden set, with hybrid search, reranking and query rewriting"],
      ["0.44 → 0.89", "retrieval on follow-up questions, by rewriting them with the conversation at no extra LLM call"],
      ["28 s → 7 s", "retrieval time after profiling, with no loss in quality"],
    ],
    stack: ["ChromaDB", "BM25", "Cross-encoder", "Gemini", "FastAPI", "Docker"],
    demo: "https://policylens-mohit.streamlit.app",
    code: "https://github.com/mohitparashar310/PolicyLens",
    video: "/demos/policylens.mp4",
    poster: "/demos/policylens.jpg",
    caption: "Asking about a policy, then opening the PDF at the cited page.",
  },
  {
    slug: "statement-insight",
    name: "Statement Insight",
    summary: "Upload a bank statement and see where the money went.",
    body:
      "Every transaction in an Indian bank statement is categorized by an LLM, with charts and a plain-English " +
      "summary. pandas computes every number; the model only writes the words.",
    checks: [
      ["163 → 29", "transactions to label after grouping repeat merchants, so a whole statement takes one LLM call"],
    ],
    stack: ["Gemini", "pandas", "Streamlit"],
    demo: "https://statement-insight-mohit.streamlit.app",
    code: "https://github.com/mohitparashar310/statement-insight",
    video: "/demos/statement.mp4",
    poster: "/demos/statement.jpg",
    caption: "Uploading a statement and reading the spending summary.",
  },
];

export const experience = [
  {
    when: "Nov 2025 – present",
    title: "Manager, Tech Transformation (AI Unit)",
    org: "Bajaj Finance Limited, Pune",
    points: [
      "Designed and built an end-to-end forecasting engine in Python and PySpark on Databricks that predicts daily resolution needs and collection achievement from 6 months of payment data, to plan collections.",
      "Engineered collection-propensity features weighted by working and non-working day patterns, improving forecast accuracy by 60%.",
      "Drove AI-led automation of a manual collections workflow, cutting manual effort by 90% and turnaround time by 95%.",
      "Partnered with business stakeholders to translate collections requirements into process flows, prototypes and user stories for the Debt Management System.",
    ],
  },
  {
    when: "Jul 2024 – Jan 2025",
    title: "AI Engineer Intern",
    org: "Rajasthan Police, State Crime Records Bureau, Jaipur",
    points: [
      "Designed and built an agentic RAG assistant for searching Hindi FIRs (police case records), combining hybrid retrieval (BM25 plus multilingual E5 embeddings) with Reciprocal Rank Fusion in Qdrant, MySQL record lookup and per-FIR source citations.",
      "Implemented an LLM-based query router that answers follow-ups from already-retrieved FIRs, keeping answers grounded and skipping a retrieval call.",
      "Served it via a FastAPI backend and Streamlit chat UI with conversation memory; selected Qwen over Llama 3.1 after side-by-side evaluation, behind an OpenAI-compatible API.",
      "Built an offline, real-time Hindi speech-to-text pipeline with Vosk.",
    ],
  },
];

export const skills = [
  ["Backend", "Python, FastAPI, REST APIs, Pydantic, SQL (MySQL), pytest, Docker, Docker Compose, Git"],
  ["LLM systems", "LangGraph, LangChain, MCP, tool calling, LLM evaluation, prompt-injection defences, Gemini, Groq"],
  ["Retrieval", "Qdrant, ChromaDB, hybrid search (BM25 + dense), RRF, cross-encoder reranking, bge/E5 embeddings"],
  ["Data", "PySpark, Databricks, pandas, NumPy, time-series forecasting"],
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Birla Institute of Technology, Mesra",
  when: "2021 – 2025",
};
