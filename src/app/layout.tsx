import type { Metadata } from "next";
import "./globals.css";
import { productionOrigin } from "@/lib/site";
const origin = productionOrigin();

const description =
  "NineTan9 is an engineering community established in 2026 in Sri Lanka. Build with purpose. Engineer with precision. Grow together.";
export const metadata: Metadata = {
  metadataBase: new URL(origin || "http://localhost:3000"),
  title: "NineTan9 Community — Engineer the Extraordinary.",
  description,
  alternates: origin ? { canonical: `${origin}/` } : undefined,
  applicationName: "NineTan9 Community",
  keywords: [
    "NineTan9",
    "engineering community",
    "Sri Lanka",
    "open source",
    "software engineering",
  ],
  openGraph: {
    title: "NineTan9 — Engineer the Extraordinary.",
    description,
    siteName: "NineTan9 Community",
    locale: "en_US",
    type: "website",
    url: origin || undefined,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "NineTan9 — Engineer the Extraordinary.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
    title: "NineTan9 — Engineer the Extraordinary.",
    description,
  },
  robots: { index: Boolean(origin), follow: Boolean(origin) },
  icons: { icon: "/brand/ninetan9-original.jpg", apple: "/brand/ninetan9-original.jpg" },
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
