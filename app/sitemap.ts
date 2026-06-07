import type { MetadataRoute } from "next";
import {
  getAllCategorySlugs,
  getAllCreatorSlugs,
  getAllPatternSlugs,
  getAllTagSlugs,
  getAllVideos,
} from "@/lib/videos";
import { SITE_URL } from "@/lib/seo";
import { getAllSearchIntentSlugs } from "@/lib/search-intent-pages";
import { getAllEditorialSlugs } from "@/lib/editorial-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];

  const categoryRoutes = getAllCategorySlugs().map((slug) => ({
    url: `${SITE_URL}/category/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const videoRoutes = getAllVideos().map((video) => ({
    url: `${SITE_URL}/video/${video.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const companyRoutes = getAllCreatorSlugs().map((slug) => ({
    url: `${SITE_URL}/company/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const patternRoutes = getAllPatternSlugs().map((slug) => ({
    url: `${SITE_URL}/pattern/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const tagRoutes = getAllTagSlugs().map((slug) => ({
    url: `${SITE_URL}/tag/${slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const inspirationRoutes = getAllSearchIntentSlugs().map((slug) => ({
    url: `${SITE_URL}/inspiration/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  const editorialRoutes = getAllEditorialSlugs().map((slug) => ({
    url: `${SITE_URL}/editorial/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.75,
  }));

  return [
    ...staticRoutes,
    ...inspirationRoutes,
    ...editorialRoutes,
    ...categoryRoutes,
    ...videoRoutes,
    ...companyRoutes,
    ...patternRoutes,
    ...tagRoutes,
  ];
}
