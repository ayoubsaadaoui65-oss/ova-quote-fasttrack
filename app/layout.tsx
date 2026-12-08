import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Google Ads Lead-to-Quote Fast-Track | Online Ventures Asia",
  description:
    "Post-enquiry revenue acceleration demo for Online Ventures Asia: deterministic Google Ads lead parsing, SKU rate-card pricing, exception flagging, and WhatsApp quote generation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased">
      <body className="min-h-full bg-[#060911] text-slate-100 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col">
        {children}
      </body>
    </html>
  );
}
