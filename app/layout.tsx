
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "SOLAIME | Premium Hair & Beauty",
    template: "%s | SOLAIME",
  },
  description:
    "Discover premium wigs, hair extensions and beauty essentials at SOLAIME.",
  applicationName: "SOLAIME",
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
