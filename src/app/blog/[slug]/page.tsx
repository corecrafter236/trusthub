import { PortableTextContent } from "@/components/portable-text";
import { SanityImage } from "@/components/sanity-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { seoToMetadata } from "@/lib/metadata";
import { formatDate } from "@/lib/utils";
import { sanityFetch } from "@/sanity/live";
import { POST_BY_SLUG_QUERY, POST_SLUGS_QUERY } from "@/sanity/queries/posts";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data } = await sanityFetch({
    query: POST_SLUGS_QUERY,
    perspective: "published",
    stega: false,
  });

  return (data ?? [])
    .map((post) => post.slug)
    .filter((slug): slug is string => Boolean(slug))
    .map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
    stega: false,
  });

  if (!data) return {};
  return seoToMetadata({
    seo: data.seo,
    fallbackTitle: data.title || slug,
    fallbackDescription: data.excerpt,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const { data } = await sanityFetch({
    query: POST_BY_SLUG_QUERY,
    params: { slug },
  });

  if (!data) notFound();

  return (
    <article>
      <Container className="max-w-3xl py-16 lg:py-24">
        <p className="text-sm text-muted">
          {[data.category?.title, formatDate(data.publishedAt)]
            .filter(Boolean)
            .join(" · ")}
        </p>
        <Heading as="h1" className="mt-3">
          {data.title}
        </Heading>
        {data.author?.name && (
          <p className="mt-4 text-sm text-muted">
            By {data.author.name}
            {data.author.role ? `, ${data.author.role}` : ""}
          </p>
        )}
        {data.mainImage && (
          <div className="mt-10 overflow-hidden rounded-2xl">
            <SanityImage
              value={data.mainImage}
              width={1400}
              height={800}
              priority
            />
          </div>
        )}
        <div className="mt-10">
          <PortableTextContent value={data.body} />
        </div>
      </Container>
    </article>
  );
}
