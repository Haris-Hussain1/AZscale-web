import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://azscaledigital.com"),

  title: {
    default: "AZ SCALE Digital AI Studio",
    template: "%s | AZ SCALE",
  },

  description: siteConfig.description,

  keywords: [
    "AI video ads",
    "AI advertising",
    "virtual model campaigns",
    "Meta Ads",
    "Facebook Ads",
    "Instagram Ads",
    "SEO",
    "digital marketing",
    "performance marketing",
    "AI marketing",
  ],

  authors: [
    {
      name: "AZ SCALE Digital AI Studio",
    },
  ],

  creator: "AZ SCALE Digital AI Studio",

  openGraph: {
    type: "website",
    title: "AZ SCALE Digital AI Studio",
    description: siteConfig.description,
    siteName: siteConfig.fullName,
  },

  twitter: {
    card: "summary_large_image",
    title: "AZ SCALE Digital AI Studio",
    description: siteConfig.description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}