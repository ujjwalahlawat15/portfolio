import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ujjwal Ahlawat | Full Stack Developer",
  description:
    "Production-grade portfolio of Ujjwal Ahlawat featuring MERN/PERN projects, backend engineering impact, and AI product development.",
  openGraph: {
    title: "Ujjwal Ahlawat Portfolio",
    description: "Full Stack Developer focused on scalable backend systems and AI-powered products.",
    type: "website"
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
