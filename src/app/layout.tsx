import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const viewport: Viewport = { themeColor: "#030d0a", colorScheme: "dark" };

export const metadata: Metadata = {
  metadataBase: new URL("https://equipai-health.vercel.app"),
  title: "EquipAI Healthcare — AI for Smarter Hospital Operations",
  description: "AI-powered clinical risk prediction, hospital ops dashboards, patient flow optimisation and admin automation for Indian healthcare providers.",
  keywords: ["healthcare AI India", "hospital AI dashboard", "patient risk prediction", "clinical AI", "hospital operations AI", "NABH compliance AI"],
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  openGraph: { title: "EquipAI Healthcare", description: "AI for Smarter Hospital Operations", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en"><body className={inter.className}>{children}</body></html>
  );
}
