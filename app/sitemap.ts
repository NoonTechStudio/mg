import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    ...services.map((s) => `/services/${s.slug}`),
    "/work",
    "/it-company-vadodara",
    "/international",
    "/contact",
    "/privacy",
  ].map((path) => ({ url: new URL(path, site.url).toString() }));
}
