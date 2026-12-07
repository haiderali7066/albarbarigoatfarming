import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { GOATS } from "@/lib/goats";
import { connectDB } from "@/lib/mongodb";
import BlogModel from "@/models/Blog";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1.0,
      images: [`${SITE_URL}/logo.png`],
    },
    {
      url: `${SITE_URL}/bakray`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
      images: [`${SITE_URL}/bakray/Barbari-Bakra.png`],
    },
    {
      url: `${SITE_URL}/aqeeqah-sadqa`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/aqeeqah-lahore`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/ceo`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const goatRoutes: MetadataRoute.Sitemap = GOATS.map((goat) => ({
    url: `${SITE_URL}/bakray/${goat.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [`${SITE_URL}${goat.image}`],
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const connected = await connectDB();
    if (connected) {
      const blogs = await BlogModel.find(
        { status: "published" },
        { slug: 1, image: 1, updatedAt: 1, createdAt: 1 }
      ).lean();

      blogRoutes = blogs.map((blog) => ({
        url: `${SITE_URL}/blog/${blog.slug}`,
        lastModified: blog.updatedAt || blog.createdAt || now,
        changeFrequency: "weekly",
        priority: 0.7,
        ...(blog.image ? { images: [blog.image] } : {}),
      }));
    }
  } catch (error) {
    console.warn("[SEO] Sitemap blog query skipped (DB offline):", error);
  }

  return [...staticRoutes, ...goatRoutes, ...blogRoutes];
}