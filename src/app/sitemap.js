import { PLANTS } from "@/data/plants";

export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://greennest.shop");
  const now = new Date();

  const staticRoutes = [
    "",
    "/plants",
    "/care",
    "/consultation",
    "/wishlist",
    "/about",
    "/contact",
    "/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" || route === "/plants" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/plants" ? 0.9 : 0.7,
  }));

  const plantRoutes = PLANTS.map((plant) => ({
    url: `${baseUrl}/plants/${plant.plantId}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...plantRoutes];
}
