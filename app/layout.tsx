import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header, Footer, JsonLd } from "@/components/Chrome";
import { SITE } from "@/lib/site";

export const viewport: Viewport = { themeColor: "#0b1020", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: "%s | MetronomeLab" },
  description: SITE.description,
  applicationName: SITE.name,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  openGraph: { type: "website", siteName: SITE.name, url: SITE.url, title: SITE.title, description: SITE.description, locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE.title, description: SITE.description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <JsonLd data={{ "@context": "https://schema.org", "@graph": [
          { "@type": "Organization", "@id": SITE.url + "/#org", name: SITE.name, url: SITE.url },
          { "@type": "WebSite", "@id": SITE.url + "/#website", url: SITE.url, name: SITE.name, publisher: { "@id": SITE.url + "/#org" }, inLanguage: "en" },
        ] }} />
      </body>
    </html>
  );
}
