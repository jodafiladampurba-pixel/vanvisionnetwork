
import "../globals.css";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { NextIntlClientProvider } from "next-intl";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import GA from "@/components/GA";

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

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const { locale } = params;
  if (!['id','en'].includes(locale)) notFound();
  const messages = await getMessages();
  return (
    <html lang={locale}>
      <body className="bg-slate-50 text-slate-800 antialiased">
        <GA />
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Navbar />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
