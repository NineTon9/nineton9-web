import type { Metadata } from "next";
import "./globals.css";
import { productionOrigin } from "@/lib/site";
const origin = productionOrigin();

const description =
  "NineTon9 is an engineering community established in 2026 in Sri Lanka. Build with purpose. Engineer with precision. Grow together.";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: "NineTon9 Community — Engineer the Extraordinary.",
  description,
  alternates: { canonical: `${origin}/` },
  applicationName: "NineTon9 Community",
  keywords: [
    "NineTon9",
    "engineering community",
    "Sri Lanka",
    "open source",
    "software engineering",
  ],
  openGraph: {
    title: "NineTon9 — Engineer the Extraordinary.",
    description,
    siteName: "NineTon9 Community",
    locale: "en_US",
    type: "website",
    url: `${origin}/`,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NineTon9 — Engineer the Extraordinary.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "NineTon9 — Engineer the Extraordinary.",
    description,
  },
  robots: { index: false, follow: false },
  icons: { icon: "/brand/nineton9-original.jpg", apple: "/brand/nineton9-original.jpg" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
