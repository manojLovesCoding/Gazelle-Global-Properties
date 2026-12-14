
import type { MetadataRoute } from "next";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "http://localhost:3000"
).replace(/\/+$/, "");

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: [
        "/",
        "/properties",
        "/about",
        "/services",
        "/contact",
        "/privacy-policy",
        "/terms-and-conditions",
      ],
      disallow: [
        "/admin/",
        "/staff/",
        "/agent/",
        "/api/",
        "/login",
      ],
    },

    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
