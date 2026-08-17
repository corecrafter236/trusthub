import { defineQuery } from "next-sanity";

export const POSTS_INDEX_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  excerpt,
  publishedAt,
  "slug": slug.current,
  mainImage,
  author->{name, "slug": slug.current},
  category->{title, "slug": slug.current}
}`);

export const POST_SLUGS_QUERY = defineQuery(`*[_type == "post" && defined(slug.current)] {
  "slug": slug.current
}`);

export const POST_BY_SLUG_QUERY = defineQuery(`*[_type == "post" && slug.current == $slug][0] {
  title,
  excerpt,
  publishedAt,
  "slug": slug.current,
  mainImage,
  body,
  author->{name, role, image, "slug": slug.current},
  category->{title, "slug": slug.current},
  seo {
    title,
    description,
    image,
    noIndex
  }
}`);
