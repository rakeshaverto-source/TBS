import { Inter, Nunito } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { getSeoGlobal } from "@/lib/server/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Rounded face matching the lettering on the school crest
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "800", "900"],
});

export async function generateMetadata() {
  // Search Console / Bing verification codes come from the admin's SEO section
  const { googleVerification, bingVerification } = await getSeoGlobal();
  return {
    // base for canonical / Open Graph URLs (set NEXT_PUBLIC_SITE_URL if the domain changes)
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://thebharatschool.com"),
    title: "Best CBSE Schools in Panchkula - The Bharat School",
    description:
      "The Bharat School, Sector 12, Panchkula: a CBSE senior secondary school with Tinkerbelle, its junior branch in Sector 8.",
    // <meta name="author"> and <meta name="publisher"> on every page (pages can override authors)
    authors: [{ name: "The Bharat School", url: "/" }],
    publisher: "The Bharat School",
    verification: {
      ...(googleVerification ? { google: googleVerification } : {}),
      ...(bingVerification ? { other: { "msvalidate.01": bingVerification } } : {}),
    },
  };
}

import SiteChrome from "@/components/SiteChrome";

export default async function RootLayout({ children }) {
  // Google Analytics / Tag Manager IDs set in the admin (SEO section); validated in getSeoGlobal
  const { gaId, gtmId } = await getSeoGlobal();
  return (
    <html
      lang="en"
      className={`${inter.variable} ${nunito.variable} h-full antialiased font-sans`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-slate-50">
        {gtmId && (
          <noscript>
            <iframe src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`} height="0" width="0" style={{ display: "none", visibility: "hidden" }} />
          </noscript>
        )}
        <SiteChrome>{children}</SiteChrome>

        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
        {gtmId && (
          <Script id="google-tag-manager" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
        )}
      </body>
    </html>
  );
}
