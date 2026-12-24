import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PageLoader from "@/components/PageLoader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Bhargav N V — Software Developer",
  description:
    "Software Developer crafting scalable applications with Java, Spring Boot, React.js, and Python. Portfolio of Bhargav N V — Kolar, Karnataka.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen bg-bg text-text-primary antialiased">
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
