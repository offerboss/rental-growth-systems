import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import "./globals.css";
import JsonLd from "./components/JsonLd";
import { organizationJsonLd, websiteJsonLd } from "./lib/seo/json-ld";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  DEFAULT_TITLE,
  SITE_NAME,
  SITE_URL,
  TITLE_TEMPLATE,
} from "./lib/seo/site-config";

// GTM container — GA4 and any future tags are managed inside GTM itself,
// not added here directly. See https://tagmanager.google.com (container
// GTM-PHTVCWM5).
const GTM_CONTAINER_ID = "GTM-PHTVCWM5";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: TITLE_TEMPLATE,
  },
  description: DEFAULT_DESCRIPTION,
  // Pages further down the tree should set their own relative canonical
  // (e.g. alternates: { canonical: "/industries/foo" }) — this is the
  // homepage default.
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    locale: "en_US",
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* Noscript fallback per Google's official GTM install instructions —
            the GoogleTagManager component below only injects the <script>
            tags, so this covers visitors with JavaScript disabled. */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_CONTAINER_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Site-wide structured data — page-level schema (e.g. Article) is added per page. */}
        <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
        {children}
      </body>
      <GoogleTagManager gtmId={GTM_CONTAINER_ID} />
    </html>
  );
}
