import type { SanityImageSource } from "@sanity/image-url";
import type { CmsCta } from "@/lib/links";

export type SeoFields = {
  title?: string | null;
  description?: string | null;
  image?: SanityImageSource | null;
  noIndex?: boolean | null;
} | null;

export type SiteSettings = {
  siteTitle?: string | null;
  tagline?: string | null;
  logo?: SanityImageSource | null;
  navigation?: CmsCta[] | null;
  footerNav?: CmsCta[] | null;
  footerText?: string | null;
  seo?: SeoFields;
} | null;
