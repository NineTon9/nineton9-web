import type { Metadata } from "next";
import "./globals.css";
import { productionOrigin } from "@/lib/site";
const origin = productionOrigin();
const indexingEnabled = process.env.SITE_ROBOTS_INDEX !== "false";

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
  robots: { index: indexingEnabled, follow: indexingEnabled },
  icons: { icon: "/brand/nineton9-original.jpg", apple: "/brand/nineton9-original.jpg" },
};
const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${origin}/#organization`,
  name: "NineTon9",
  description:
    "Engineer the Extraordinary. A student-led developer collective building meaningful technology through innovation, engineering and collaboration.",
  url: origin,
  logo: `${origin}/brand/nineton9-original.jpg`,
  sameAs: ["https://github.com/NineTon9"],
  slogan: "Engineer the Extraordinary.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
