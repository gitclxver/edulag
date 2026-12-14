import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Edulag | Learning, Without Limits",
    template: "%s | Edulag",
  },

  description:
    "Affordable, flexible peer-to-peer tutoring for Namibian high school and university students. Learn from people who understand your journey.",

  applicationName: "Edulag",

  keywords: [
    "Edulag",
    "Namibia tutoring",
    "NUST tutoring",
    "University tutoring",
    "Peer tutoring",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
