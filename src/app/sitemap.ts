import type { MetadataRoute } from "next";
import { siteUrl } from "@/sanity/env";
import { sanityFetch } from "@/sanity/live";
import { PAGE_SLUGS_QUERY } from "@/sanity/queries/settings";
import { POST_SLUGS_QUERY } from "@/sanity/queries/posts";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ data: pages }, { data: posts }] = await Promise.all([
    sanityFetch({ query: PAGE_SLUGS_QUERY, stega: false }),
    sanityFetch({ query: POST_SLUGS_QUERY, stega: false }),
  ]);

  const pageEntries = (pages ?? [])
    .map((page) => page.slug)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({
      url: `${siteUrl}/${slug}`,
      lastModified: new Date(),
    }));

  const postEntries = (posts ?? [])
    .map((post) => post.slug)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({
      url: `${siteUrl}/blog/${slug}`,
      lastModified: new Date(),
    }));

  return [
    { url: siteUrl, lastModified: new Date() },
    { url: `${siteUrl}/blog`, lastModified: new Date() },
    ...pageEntries,
    ...postEntries,
  ];
}
