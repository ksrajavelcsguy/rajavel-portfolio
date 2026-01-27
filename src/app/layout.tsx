import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rajavel KS | AI & Data Systems",
  description:
    "Portfolio of Rajavel KS — production-grade analytics, ML, and GenAI systems (RAG, evaluation, monitoring).",
  metadataBase: new URL("https://ksrajavel.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
