import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fit & Flex | Train for a Stronger Life",
  description:
    "Thoughtful coaching, quality equipment, and room to move together. Find your training routine at Fit & Flex and start with a free week.",
  keywords: [
    "gym",
    "fitness club",
    "Fit & Flex",
    "personal training",
    "HIIT workout",
    "Olympic lifting",
    "boxing gym",
    "recovery sauna cold plunge",
  ],
  openGraph: {
    title: "Fit & Flex | Train for a Stronger Life",
    description:
      "Thoughtful coaching, quality equipment, and room to move together. Find your training routine at Fit & Flex.",
    url: "https://fitandflexgym.com",
    siteName: "Fit & Flex",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
