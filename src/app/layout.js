
import "../styles/portfolio.css";
import Script from "next/script";

export const metadata = {
  title: "Kaucikan | Data Engineering & Full Stack Developer",
  description:
    "Portfolio of Kaucikan Gajendran — Computer Science and Business Systems undergraduate building scalable ETL pipelines with Python, SQL, PySpark, Databricks, AWS and Delta Lake, and full-stack applications with React.js, FastAPI and Node.js.",

  openGraph: {
    title: "Kaucikan Gajendran | Data Engineering & Full Stack Developer",
    description:
      "Portfolio of Kaucikan Gajendran — Data Engineering (Python, SQL, PySpark, Databricks, AWS, Delta Lake) and Full Stack Development (React.js, FastAPI, Node.js).",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>

      <body>
        {children}

        <Script
          src="https://app.unifiedrag.com/widget.js?v=2.1"
          data-chatbot-id="01a29824-b0b6-707a-a5c2-45eb3d3a7b0a"
          data-api-url="https://backend.unifiedrag.com/api"
          data-color="#000000"
          data-position="bottom-right"
          data-avatar-url="https://backend.unifiedrag.com/api/default-chatbot-icon"
          data-auto-open="false"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
