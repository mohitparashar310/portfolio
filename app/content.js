// Everything on the site lives here, so you can edit text without touching the layout.

export const person = {
  name: "Mohit Parashar",
  role: "AI Engineer",
  location: "Pune, India",
  intro:
    "I build LLM applications where code checks the model's work: agents whose decisions come from code, " +
    "retrieval that cites the exact page, and evaluation sets that tell me whether a change actually helped. " +
    "By day I work in Bajaj Finance's AI Unit on AI and analytics for lending and collections.",
  email: "mohitdparashar310@gmail.com",
  github: "https://github.com/mohitparashar310",
  linkedin: "https://www.linkedin.com/in/mohit-parashar-781121262",
};

// The hero: two real outputs, each with a note saying where the checked fact comes from.
export const proof = [
  {
    from: "PolicyLens",
    question: "Is knee replacement surgery covered?",
    before: "Yes. Joint replacement surgery is covered after a ",
    fact: "24-month waiting period",
    after: ". The wait does not apply if the surgery follows an accident.",
    note: "Found on pages 19–20 of the HDFC ERGO Optima Restore policy wording.",
  },
  {
    from: "LoanDesk",
    question: "Is LD-09 eligible for ₹5 lakh over 36 months at 14%?",
    before: "Not eligible: the debt-to-income ratio is ",
    fact: "53.9%",
    after: ", above the 50% limit.",
    note: "Calculated in code from the verified income. The model only writes the explanation.",
  },
];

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
    org: "Bajaj Finance, Pune",
    points: [
      "Built the Milestone Resolution Forecast Engine in Python and PySpark, forecasting daily resolution needs and collection achievement from six months of payment data.",
      "Added collection-propensity scores from working and non-working day patterns, improving forecast accuracy by 60%.",
      "Drove AI-led automation in collections operations, cutting manual effort by 90% and turnaround time by 95%.",
    ],
  },
  {
    when: "Jul 2024 – Jan 2025",
    title: "AI Engineer Intern",
    org: "Rajasthan Police, State Crime Records Bureau, Jaipur",
    points: [
      "Built an agentic RAG assistant for searching FIRs written in Hindi: hybrid retrieval (BM25 + multilingual E5) fused in Qdrant, full records from MySQL, and an LLM router that tells a new search from a follow-up.",
      "Served it through FastAPI with a Streamlit chat; chose Qwen over Llama 3.1 after comparing their answers side by side.",
      "Built an offline, real-time Hindi speech-to-text pipeline with Vosk.",
    ],
  },
];

export const skills = [
  ["LLMs and agents", "Gemini, Groq and OpenAI-compatible APIs, tool calling, LangGraph, MCP, structured output, prompt engineering, LLM evaluation"],
  ["Retrieval", "Embeddings (bge, E5), Qdrant, ChromaDB, BM25 hybrid search, reranking, query rewriting, citations"],
  ["Engineering", "Python, FastAPI, Pydantic, pytest, Docker, SQL, Git, Streamlit"],
  ["Data", "pandas, NumPy, PySpark, Databricks, forecasting"],
];

export const education = {
  degree: "B.Tech, Computer Science and Engineering",
  school: "Birla Institute of Technology, Mesra",
  when: "2021 – 2025",
};
