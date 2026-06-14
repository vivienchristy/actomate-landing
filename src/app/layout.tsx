import type { Metadata } from "next";
import { Domine, Urbanist } from "next/font/google";
import "./globals.css";

const domine = Domine({
  weight: ["700"],
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const urbanist = Urbanist({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteUrl = "https://actomate.ai";
const siteTitle = "Actomate — HRDC-Claimable Microsoft Excel Training";
const siteDescription =
  "In-house Microsoft Excel training led by practitioners who use Excel daily for real actuarial, financial, and analytical work. HRDC claimable in Malaysia.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Excel training",
    "HRDC claimable",
    "in-house training",
    "Microsoft Excel courses",
    "corporate training Malaysia",
  ],
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Actomate",
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${domine.variable} ${urbanist.variable} antialiased`}
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
