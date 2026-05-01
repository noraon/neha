import type { Metadata } from "next";
import { heading, body } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Neha Oraon — Software Engineer",
  description:
    "Portfolio of Neha Oraon, Software Engineer at Qualcomm with 6+ years of experience building high-performance systems. Ex-Samsung. IIIT Allahabad alumna.",
  metadataBase: new URL("https://nehaoraon.dev"),
  openGraph: {
    title: "Neha Oraon — Software Engineer",
    description:
      "Software Engineer at Qualcomm | Ex-Samsung. Building high-performance systems with C/C++ and embedded expertise.",
    url: "https://nehaoraon.dev",
    siteName: "Neha Oraon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Neha Oraon — Software Engineer",
    description:
      "Software Engineer at Qualcomm | Ex-Samsung. IIIT Allahabad alumna.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: "https://nehaoraon.dev" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
