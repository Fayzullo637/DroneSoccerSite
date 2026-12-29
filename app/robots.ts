import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ["/", "/api/news-image/"], disallow: ["/admin", "/api", "/dashboard", "/profile", "/checkout"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
