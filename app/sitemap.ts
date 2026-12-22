import type { MetadataRoute } from "next";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/experience"].map((path) => ({ url: `${siteUrl}${path}` }));
}
