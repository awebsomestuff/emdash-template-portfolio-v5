import type { APIRoute } from "astro";
import { getEmDashCollection } from "emdash";

const siteTitle = "Portfolio";

export const GET: APIRoute = async ({ url }) => {
	const siteUrl = url.origin;
	const { entries: projects } = await getEmDashCollection("projects", {
		orderBy: { published_at: "desc" },
		limit: 20,
	});

	const items = projects
		.filter((p) => p.data.publishedAt)
		.map((project) => {
			const projectUrl = `${siteUrl}/projects/${project.id}`;
			return `    <item>
      <title>${escapeXml(project.data.title)}</title>
      <link>${projectUrl}</link>
      <guid isPermaLink="true">${projectUrl}</guid>
      <pubDate>${project.data.publishedAt!.toUTCString()}</pubDate>
      <description>${escapeXml(project.data.description || "")}</description>
    </item>`;
		})
		.join("\n");

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${siteUrl}</link>
    <atom:link href="${siteUrl}/rss.xml" rel="self" type="application/rss+xml"/>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>`,
		{
			headers: {
				"Content-Type": "application/rss+xml; charset=utf-8",
				"Cache-Control": "public, max-age=3600",
			},
		},
	);
};

function escapeXml(s: string): string {
	return s
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&apos;");
}
