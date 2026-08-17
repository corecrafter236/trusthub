import Link from "next/link";
import { EmptyState } from "@/components/empty-state";
import { Reveal } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity-image";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { formatDate } from "@/lib/utils";
import { sanityFetch } from "@/sanity/live";
import { POSTS_INDEX_QUERY } from "@/sanity/queries/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on trust, security, and building for customers.",
};

export default async function BlogIndexPage() {
  const { data } = await sanityFetch({ query: POSTS_INDEX_QUERY, stega: false });
  const posts = data ?? [];

  if (posts.length === 0) {
    return (
      <EmptyState
        title="No posts yet"
        body="Create an Author, a Category, and a Post in Studio. This list is a GROQ query ordered by published date."
      />
    );
  }

  return (
    <Container className="py-20 lg:py-28">
      <Reveal>
        <Heading as="h1">Blog</Heading>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Practical writing on trust operations, security reviews, and shipping
          faster with evidence your customers can verify.
        </p>
      </Reveal>
      <ul className="mt-12 grid gap-8 md:grid-cols-2">
        {posts.map((post, index) => (
          <Reveal as="li" key={post._id} delay={index * 80}>
            <Link
              href={`/blog/${post.slug}`}
              className="lift group block overflow-hidden rounded-[12px] bg-surface-muted"
            >
              {post.mainImage && (
                <SanityImage
                  value={post.mainImage}
                  width={800}
                  height={480}
                  className="h-48 object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              )}
              <div className="p-6">
                <p className="text-sm text-muted">
                  {[post.category?.title, formatDate(post.publishedAt)]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-ink group-hover:text-accent">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Container>
  );
}
