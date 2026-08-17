export type CmsLink = {
  linkType?: "home" | "internal" | "external" | string | null;
  externalUrl?: string | null;
  openInNewTab?: boolean | null;
  internalLink?: {
    _type?: string | null;
    title?: string | null;
    slug?: string | null;
  } | null;
} | null;

export type CmsCta = {
  _key?: string;
  label?: string | null;
  link?: CmsLink;
} | null;

export function hrefFromLink(link?: CmsLink): string | undefined {
  if (!link) return undefined;
  if (link.linkType === "home") return "/";
  if (link.linkType === "blog") return "/blog";
  if (link.linkType === "external") return link.externalUrl ?? undefined;

  const slug = link.internalLink?.slug;
  if (!slug) return undefined;
  if (link.internalLink?._type === "post") return `/blog/${slug}`;
  return `/${slug}`;
}

export function isExternalHref(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href);
}
