import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/services", "/contact", ...services.map((s) => `/services/${s.slug}`)].map((path) => ({
    url: `${site.url}${path}`,
  }));
}
