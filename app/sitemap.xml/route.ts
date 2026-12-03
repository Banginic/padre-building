export const revalidate = 86400;

import { NextResponse } from "next/server";
import { db } from "@/drizzle/index";
import { products, projects } from "@/drizzle/schema";
import { escapeXml } from "@/lib/escapeXml";
import { Service, SERVICES } from "@/features/services/constants";

type SitemapEntry = {
  path: string;
  priority: number;
  lastmod: string;
};

const baseUrl = process.env.BASE_URL!;

const STATIC_PAGES: Omit<SitemapEntry, "lastmod">[] = [
  { path: "", priority: 1.0 },
  { path: "products", priority: 0.7 },
  { path: "about-us", priority: 0.8 },
  { path: "projects", priority: 0.6 },
  { path: "contact-us", priority: 0.4 },
  { path: "services", priority: 0.5 },
  { path: "news", priority: 0.7 },
  { path: "faq", priority: 0.3 },
];

function buildXml(pages: SitemapEntry[]) {
  const body = pages
    .map(
      (page) => `
  <url>
    <loc>${escapeXml(`${baseUrl}/${page.path}`)}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
}

export async function GET() {
  const today = new Date().toISOString();

  // Static pages
  const staticPages: SitemapEntry[] = STATIC_PAGES.map((page) => ({
    ...page,
    lastmod: today,
  }));

  // Dynamic service detail pages
  const servicePages: SitemapEntry[] = SERVICES.map((service: Service) => ({
    path: `services/${service.slug}`,
    priority: 0.7,
    lastmod: today,
  }));

  let productPages: SitemapEntry[] = [];
  let projectPages: SitemapEntry[] = [];

  try {
    const [availableProducts, availableProjects] = await Promise.all([
      db.select().from(products),
      db.select().from(projects),
    ]);

    productPages = availableProducts.map((product) => ({
      path: `products/${product.slug}`,
      priority: 0.8,
      lastmod: product.updatedAt
        ? new Date(product.updatedAt).toISOString()
        : today,
    }));

    projectPages = availableProjects.map((project) => ({
      path: `projects/${project.slug}`,
      priority: 0.4,
      lastmod: project.updatedAt
        ? new Date(project.updatedAt).toISOString()
        : today,
    }));
  } catch (error) {
    console.error("sitemap: failed to fetch dynamic pages from DB", error);
  }

  const allPages = [
    ...staticPages,
    ...servicePages,
    ...productPages,
    ...projectPages,
  ];

  return new NextResponse(buildXml(allPages), {
    headers: {
      "Content-Type": "application/xml",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=86400",
    },
  });
}
