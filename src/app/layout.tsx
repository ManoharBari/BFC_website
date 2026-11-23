import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/bfc/site";
import { JsonLd } from "@/components/seo/json-ld";
import { getOrganizationSchema, getWebSiteSchema } from "@/lib/schema";

export const viewport: Viewport = {
  themeColor: "#0f0709",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://bfcsports.mu"),
  title: {
    default: "Battle For Champions | Mauritius MMA, Muay Thai & BJJ",
    template: "%s | Battle For Champions",
  },
  description:
    "Battle For Champions (BFC) is Mauritius' premier combat sports organization, featuring elite MMA, Muay Thai, and BJJ bouts sanctioned by GAMMA & MBJJF.",
  authors: [{ name: "Battle For Champions" }],
  creator: "Battle For Champions (BFC)",
  publisher: "Battle For Champions (BFC)",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_MU",
    url: "https://bfcsports.mu",
    siteName: "Battle For Champions (BFC)",
    title: "Battle For Champions | Mauritius Combat Sports Championship",
    description:
      "Mauritius' premier combat sports organization. Elite Mixed Martial Arts, Muay Thai, and Brazilian Jiu-Jitsu events sanctioned by GAMMA & MBJJF.",
    images: [
      {
        url: "/assets/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Battle For Champions Mauritius Combat Sports Championship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Battle For Champions | Mauritius Combat Sports Championship",
    description:
      "Mauritius' premier combat sports championship. Elite MMA, Muay Thai & BJJ events sanctioned by GAMMA & MBJJF at Phoenix Gymnasium.",
    images: ["/assets/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    google: "s4IiLCOXyG-MuIowtPN7YoqayRJMnH9CJK0mMmF-1x4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <JsonLd schema={[getOrganizationSchema(), getWebSiteSchema()]} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Big+Shoulders:opsz,wght@10..72,100..900&display=swap"
        />
        <link
          rel="alternate"
          type="text/plain"
          href="https://bfcsports.mu/llms.txt"
          title="LLMs.txt for AI Search Engines"
        />
      </head>
      <body className="bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground">
        <div className="relative min-h-screen bg-background text-foreground flex flex-col justify-between">
          <SiteHeader />
          <main id="top" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
