import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { PageLayoutHeader } from "@/components/page-layout-header";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FE Stream March 05",
  description: "Examples and guides for the FE Stream March 05 session.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen bg-background">
          <PageLayoutHeader />
          {children}
        </div>
      </body>
    </html>
  );
}
