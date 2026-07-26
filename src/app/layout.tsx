import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Product Sourcing Service | The Supply Hut",
  description: "Get professional, personal product sourcing for your business. We search manufacturers, negotiate MOQ, request quotes, and compare options for a one-time fee of £99.",
  keywords: ["product sourcing", "supplier negotiation", "manufacturer search", "importing", "wholesale", "The Supply Hut", "sourcing agent"],
  openGraph: {
    title: "Product Sourcing Service | The Supply Hut",
    description: "Our team personally handles your product requests and works directly with trusted suppliers to identify the right product options for your business.",
    type: "website",
    locale: "en_GB",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
