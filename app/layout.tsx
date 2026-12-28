import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { serviceGroups, services } from "@/lib/services";
import { site } from "@/lib/site";
import Footer from "./components/Footer";
import Header from "./components/Header";
import JsonLd from "./components/JsonLd";
import LeadTracking from "./components/LeadTracking";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "MeridianGrid", template: "%s | MeridianGrid" },
  applicationName: "MeridianGrid",
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#071f4d" };

const business = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/logo.png`,
      image: `${site.url}/opengraph-image`,
      description:
        "IT company in Vadodara, India. Websites, SEO, custom software, AppSheet apps, AI automation, Google Workspace, cloud and IT support for businesses in India and abroad.",
      telephone: "+918000403090",
      email: site.email,
      founder: { "@type": "Person", name: site.owner },
      address: { "@type": "PostalAddress", addressLocality: "Vadodara", addressRegion: "Gujarat", addressCountry: "IN" },
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
      areaServed: [
        { "@type": "City", name: "Vadodara" },
        { "@type": "Country", name: "India" },
        "Worldwide",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "IT services",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` },
        })),
      },
      sameAs: ["https://github.com/MeridianGrid"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#business` },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">
        <a href="#main" className="btn btn-navy sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:px-5 focus:py-3">
          Skip to content
        </a>
        <Header groups={serviceGroups.map((g) => ({ name: g.name, items: g.items.map(({ slug, name }) => ({ slug, name })) }))} />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={business} />
        <LeadTracking />
      </body>
      <GoogleAnalytics gaId="G-5LJFH0R4TV" />
    </html>
  );
}
