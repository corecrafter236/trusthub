import { defineQuery } from "next-sanity";

const ctaProjection = /* groq */ `
  label,
  link {
    linkType,
    externalUrl,
    openInNewTab,
    internalLink->{_type, title, "slug": slug.current}
  }
`;

const sectionsProjection = /* groq */ `
  sections[] {
    ...,
    _key,
    primaryCta { ${ctaProjection} },
    secondaryCta { ${ctaProjection} },
    cta { ${ctaProjection} }
  }
`;

const seoProjection = /* groq */ `
  seo {
    title,
    description,
    image,
    noIndex
  }
`;

export const SETTINGS_QUERY = defineQuery(`*[_type == "settings"][0] {
  siteTitle,
  tagline,
  logo,
  navigation[] {
    _key,
    ${ctaProjection}
  },
  footerNav[] {
    _key,
    ${ctaProjection}
  },
  footerText,
  ${seoProjection}
}`);

export const HOME_PAGE_QUERY = defineQuery(`*[_type == "homePage"][0] {
  title,
  ${sectionsProjection},
  ${seoProjection}
}`);

export const PAGE_SLUGS_QUERY = defineQuery(`*[_type == "page" && defined(slug.current)] {
  "slug": slug.current
}`);

export const PAGE_BY_SLUG_QUERY = defineQuery(`*[_type == "page" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  ${sectionsProjection},
  ${seoProjection}
}`);
