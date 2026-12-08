import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/400-italic.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "./globals.css";

export const metadata = {
  title: "Mohit Parashar · AI Engineer",
  description:
    "AI Engineer building LLM agents and RAG applications where code checks the model's work. Live demos of LoanDesk, PolicyLens and Statement Insight.",
  openGraph: {
    title: "Mohit Parashar · AI Engineer",
    description: "LLM agents and RAG applications where code checks the model's work, with live demos.",
    images: ["/demos/loandesk.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
