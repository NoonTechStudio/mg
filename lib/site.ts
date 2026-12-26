import type { Metadata } from "next";

export const site = {
  url: "https://www.meridiangrid.in",
  name: "MeridianGrid",
  phone: "+91 80004 03090",
  phoneHref: "tel:+918000403090",
  whatsapp: "918000403090",
  email: "hello@meridiangrid.in",
  city: "Vadodara",
  hours: "Monday to Saturday, 9 am to 7 pm IST",
  gstin: "24DPLPS3319D1ZW",
  udyam: "GJ-24-0235549",
  owner: "Zul Surti",
  terms: "/terms-and-conditions.pdf",
} as const;

/** WhatsApp link with the first message already written. */
export function whatsapp(message = "Hi MeridianGrid, I need help with: ") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Per-page metadata. Always sets the canonical, so no page inherits the homepage's. */
export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "MeridianGrid, IT company in Vadodara, India" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
  };
}
