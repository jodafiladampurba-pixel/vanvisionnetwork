import "./globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "VAN VISION NETWORK",
    template: "%s | VAN VISION NETWORK",
  },
  description: "IT Networking & CCTV terintegrasi: survey, desain, instalasi, monitoring 24/7.",
  openGraph: {
    title: "VAN VISION NETWORK",
    description: "IT Networking & CCTV terintegrasi",
    images: ["/og-image.jpg"],
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="bg-slate-50 text-slate-800 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
