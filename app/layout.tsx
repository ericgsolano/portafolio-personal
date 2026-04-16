import type { Metadata } from "next";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import { LanguageProvider } from "@/components/LanguageProvider";

export const metadata: Metadata = {
  title: "Eric Solano — Data Engineer | Analytics & AI",
  description:
    "Data Engineer especializado en Business Analytics, Data Platforms e Inteligencia Artificial. Transformo datos en decisiones y productos de alto impacto.",
  keywords: [
    "Data Engineer",
    "Business Analytics",
    "Data Platform",
    "Artificial Intelligence",
    "Machine Learning",
    "Snowflake",
    "Databricks",
    "Apache Spark",
  ],
  authors: [{ name: "Eric Solano" }],
  openGraph: {
    title: "Eric Solano — Data Engineer | Analytics & AI",
    description:
      "Transformo datos en decisiones, productos y sistemas de alto impacto.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@300;400;500&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          <LanguageProvider>{children}</LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
