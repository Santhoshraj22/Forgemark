import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://forgemark.co"),
  title: {
    default: "Forgemark — Find Verified Tradespeople Near You",
    template: "%s · Forgemark",
  },
  description:
    "Forgemark connects homeowners with verified, rated tradespeople across the country. Post a project, compare proposals, and pay safely through milestone-secured payments.",
  keywords: ["tradespeople", "contractors marketplace", "home renovation", "verified tradespeople"],
  openGraph: {
    title: "Forgemark — Find Verified Tradespeople Near You",
    description: "Post your project, get matched with verified local tradespeople, and pay safely.",
    url: "https://forgemark.co",
    siteName: "Forgemark",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-white font-body antialiased">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-amber-400 focus:px-4 focus:py-2 focus:text-navy">
          Skip to content
        </a>
        <ScrollProgress />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
