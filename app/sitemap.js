import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-static";

export default function sitemap() {
  const routes = ["", "/work", "/services", "/about", "/careers", "/get-in-touch"];

  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2025-01-01"),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
