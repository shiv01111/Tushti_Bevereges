import { MetadataRoute } from "next";

const baseUrl = "https://tushti.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/products",
    "/flavours",
    "/distributor",
    "/retailer",
    "/gallery",
    "/contact",
    "/careers",
    "/faq",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : 0.8,
  }));
}
