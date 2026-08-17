import { EmptyState } from "@/components/empty-state";
import { PageBuilder } from "@/components/sections/page-builder";
import { seoToMetadata } from "@/lib/metadata";
import { sanityFetch } from "@/sanity/live";
import {
  PAGE_BY_SLUG_QUERY,
  PAGE_SLUGS_QUERY,
} from "@/sanity/queries/settings";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data } = await sanityFetch({
    query: PAGE_SLUGS_QUERY,
    perspective: "published",
    stega: false,
  });

  return (data ?? [])
    .map((page) => page.slug)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: PAGE_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
  });

  if (!data) return {};
  return seoToMetadata({
    seo: data.seo,
    fallbackTitle: data.title || slug,
  });
}

export default async function MarketingPage({ params }: PageProps) {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: PAGE_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!data) notFound();

  if (!data.sections?.length) {
    return (
      <EmptyState
        title={data.title || slug}
        body="This page exists in Sanity but has no sections yet. Add blocks in Studio to see them here."
      />
    );
  }

  return <PageBuilder sections={data.sections} />;
}
