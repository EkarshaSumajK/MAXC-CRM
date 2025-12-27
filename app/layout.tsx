import React from "react";
import type { Metadata } from "next";
import "./globals.css";

// Fonts are loaded via index.html link tag
// const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
// const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "MAXC CRM",
  description: "Advanced Dark Mode CRM Dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`font-sans antialiased min-h-screen bg-background text-foreground overflow-hidden`}
      >
        {children}
      </body>
    </html>
  );
}