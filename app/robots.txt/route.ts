import { NextResponse } from "next/server";

const baseUrl = process.env.BASE_URL!;
export async function GET() {
  const content = `
User-agent: *
Disallow: /a5b8c5e0-9f42-7d6e-8401-5f7c2b6e8b24/
Disallow: /footer/
Disallow: /checkout/
Disallow: /api/
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
  `.trim();

 
  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
