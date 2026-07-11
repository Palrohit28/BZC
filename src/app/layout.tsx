import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Building Zero Consultants (BZC) | Premium Sustainability & Net-Zero Advisory",
  description: "BZC is a global science-led sustainability, ESG, carbon accounting, and net-zero advisory firm. Delivering comprehensive solutions across buildings, businesses, products, events, and people.",
  keywords: ["decarbonization", "net-zero", "carbon accounting", "ESG strategy", "green building certification", "LEED", "EDGE", "IGBC", "Life Cycle Assessment", "BZC", "Building Zero Consultants"],
  authors: [{ name: "Building Zero Consultants" }],
  openGraph: {
    title: "Building Zero Consultants (BZC) | Premium Net-Zero Advisory",
    description: "Integrated sustainability consulting delivering comprehensive solutions across buildings, businesses, products, events, and people.",
    url: "https://buildingzero.net",
    siteName: "Building Zero Consultants",
    type: "website",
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
      className={`${inter.variable} ${cormorant.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-bone text-charcoal flex flex-col selection:bg-primary selection:text-bone antialiased font-sans">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
