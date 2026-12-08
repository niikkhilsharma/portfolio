import type { MetadataRoute } from "next";

const prodUrl = process.env.NEXT_PUBLIC_PROD_CUSTOM_DOMAIN_URL!;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: prodUrl,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 1,
    },
    {
      url: prodUrl + "/resume",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.8,
    },
    {
      url: prodUrl + "/blog",
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...[
      "/blog/api-design-principles",
      "/blog/remote-work-productivity",
      "/blog/typescript-best-practices",
      "/blog/nextjs-performance-tips",
      "/blog/testing-react-apps",
      "/blog/git-workflow-guide",
      "/blog/building-design-systems",
    ].map((path) => ({
      url: prodUrl + path,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
