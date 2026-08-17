import type { Metadata } from "next";
import { urlFor } from "@/sanity/image";
import { siteUrl } from "@/sanity/env";
import type { SeoFields } from "@/lib/site";

export function seoToMetadata({
  seo,
  fallbackTitle,
  fallbackDescription,
}: {
  seo?: SeoFields;
  fallbackTitle: string;
  fallbackDescription?: string | null;
}): Metadata {
  const title = seo?.title || fallbackTitle;
  const description = seo?.description || fallbackDescription || undefined;
  const imageUrl = seo?.image
    ? urlFor(seo.image).width(1200).height(630).fit("crop").url()
    : undefined;

  return {
    title,
    description,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    openGraph: {
      title,
      description,
      url: siteUrl,
      images: imageUrl ? [{ url: imageUrl, width: 1200, height: 630 }] : undefined,
    },
  };
}
