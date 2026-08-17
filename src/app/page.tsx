import { EmptyState } from "@/components/empty-state";
import { PageBuilder } from "@/components/sections/page-builder";
import { seoToMetadata } from "@/lib/metadata";
import { sanityFetch } from "@/sanity/live";
import { HOME_PAGE_QUERY } from "@/sanity/queries/settings";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY, stega: false });
  return seoToMetadata({
    seo: data?.seo,
    fallbackTitle: "Trust infrastructure for modern companies",
    fallbackDescription:
      "TrustHub helps teams collect, review, and share security evidence without slowing the business down.",
  });
}

export default async function HomePage() {
  const { data } = await sanityFetch({ query: HOME_PAGE_QUERY, stega: false });

  if (!data) {
    return (
      <EmptyState
        title="Home is empty"
        body="Open Sanity Studio, edit the Home singleton, and add a Hero plus a few sections. This page reads that document with GROQ."
      />
    );
  }

  return <PageBuilder sections={data.sections} />;
}
