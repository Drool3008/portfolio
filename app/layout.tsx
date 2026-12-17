import type { Metadata } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

// System font first (SF on Apple devices); Inter is the fallback elsewhere.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — Developer & Product`,
  description:
    "Dhawal Pawanarkar — full-stack developer and product-minded M.Tech (Product Design & Management) student at IIIT Hyderabad. I build software and shape products.",
  keywords: [
    "Software Engineer",
    "Full-Stack Developer",
    "Node.js",
    "React",
    "IIIT Hyderabad",
    "Portfolio",
  ],
  authors: [{ name: site.name }],
  openGraph: {
    title: `${site.name} — Developer & Product`,
    description:
      "Full-stack developer and product-minded builder. Building real, usable products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${instrument.variable}`}>
      <body className="antialiased font-sans">{children}</body>
    </html>
  );
}
