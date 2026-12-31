import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2", variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://yourtripdost.example"),
  title: { default: "YourTripDost | Thoughtfully planned journeys", template: "%s | YourTripDost" },
  description: "Tell us what kind of trip you have in mind. YourTripDost will help shape a journey around you.",
  icons: { icon: "/brand-home-icon.png", shortcut: "/brand-home-icon.png", apple: "/brand-home-icon.png" },
  openGraph: { title: "YourTripDost", description: "Thoughtfully planned journeys, built around you.", type: "website", images: ["/opengraph-image.svg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
