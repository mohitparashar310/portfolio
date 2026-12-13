import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/ibm-plex-sans/400.css";
import "@fontsource/ibm-plex-sans/400-italic.css";
import "@fontsource/ibm-plex-sans/500.css";
import "@fontsource/ibm-plex-sans/600.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://mohitparasharportfolio.vercel.app"),
  title: "Mohit Parashar · AI Engineer",
  description:
    "AI Engineer building RAG systems, agents and MCP servers that people can trust. Live demos of LoanDesk, PolicyLens and Statement Insight, and an AI assistant that answers questions about my work.",
  openGraph: {
    title: "Mohit Parashar · AI Engineer",
    description: "RAG systems, agents and MCP servers that people can trust, with live demos.",
    images: ["/demos/loandesk.jpg"],
  },
};

export const viewport = { themeColor: "#0d131c" };

// Sets the saved theme before the page paints, so there's no flash of the wrong colours.
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="light")document.documentElement.dataset.theme="light"}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
