import type { MetadataRoute } from "next";

const siteUrl = "https://emberandash.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/contact"];

  return routes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.7,
  }));
}
