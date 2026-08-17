import Link from "next/link";
import { SiteLogo } from "@/components/layout/site-logo";
import { StickyHeader } from "@/components/layout/sticky-header";
import { Container } from "@/components/ui/container";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { hrefFromLink } from "@/lib/links";
import type { SiteSettings } from "@/lib/site";

export function Header({ settings }: { settings: SiteSettings }) {
  const nav = settings?.navigation ?? [];

  return (
    <StickyHeader>
      <Container className="flex h-[4.25rem] items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center">
          <SiteLogo title={settings?.siteTitle || "TrustHub"} />
        </Link>
        <div className="flex items-center gap-3 sm:gap-5">
          <nav aria-label="Primary" className="hidden items-center gap-5 text-sm md:flex">
            {nav.length === 0 ? (
              <Link className="relative text-sm text-muted transition-colors duration-500 hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100" href="/blog">
                Blog
              </Link>
            ) : (
              nav.map((item) => {
                const href = hrefFromLink(item?.link);
                if (!href || !item?.label) return null;
                return (
                  <Link
                    key={item._key}
                    href={href}
                    className="relative text-sm text-muted transition-colors duration-500 hover:text-ink after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-ink after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                );
              })
            )}
          </nav>
          <ThemeToggle />
        </div>
      </Container>
      {nav.length > 0 && (
        <div className="border-t border-border/70 md:hidden">
          <Container className="flex gap-4 overflow-x-auto py-2.5 text-sm">
            {nav.map((item) => {
              const href = hrefFromLink(item?.link);
              if (!href || !item?.label) return null;
              return (
                <Link
                  key={item._key}
                  href={href}
                  className="shrink-0 text-muted hover:text-ink"
                >
                  {item.label}
                </Link>
              );
            })}
          </Container>
        </div>
      )}
    </StickyHeader>
  );
}

export function Footer({ settings }: { settings: SiteSettings }) {
  const nav = settings?.footerNav ?? [];
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border">
      <Container className="flex flex-col gap-6 py-14 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-3">
          <SiteLogo title={settings?.siteTitle || "TrustHub"} />
          <p className="text-sm text-muted">
            {settings?.footerText ||
              `© ${year} ${settings?.siteTitle || "TrustHub"}. All rights reserved.`}
          </p>
        </div>
        {nav.length > 0 && (
          <nav aria-label="Footer" className="flex flex-wrap gap-4 text-sm">
            {nav.map((item) => {
              const href = hrefFromLink(item?.link);
              if (!href || !item?.label) return null;
              return (
                <Link key={item._key} href={href} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </Link>
              );
            })}
          </nav>
        )}
      </Container>
    </footer>
  );
}
