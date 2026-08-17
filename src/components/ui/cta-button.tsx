import { Button } from "@/components/ui/button";
import { hrefFromLink, type CmsCta } from "@/lib/links";

export function CtaButton({
  cta,
  variant = "primary",
}: {
  cta?: CmsCta;
  variant?: "primary" | "secondary" | "ghost";
}) {
  if (!cta?.label) return null;
  const href = hrefFromLink(cta.link);
  if (!href) return null;

  return (
    <Button
      href={href}
      variant={variant}
      openInNewTab={Boolean(cta.link?.openInNewTab)}
    >
      {cta.label}
    </Button>
  );
}
