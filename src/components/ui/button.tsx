import Link from "next/link";
import { isExternalHref } from "@/lib/links";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  openInNewTab?: boolean;
};

const variants = {
  primary:
    "bg-accent text-white hover:bg-accent-hover dark:text-cta-on-accent",
  secondary:
    "bg-transparent text-ink ring-1 ring-border hover:bg-surface-muted",
  ghost: "text-ink hover:bg-surface-muted",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  openInNewTab,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-[color,background-color,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.03] active:scale-[0.99]",
    variants[variant],
    className,
  );

  const external = openInNewTab || isExternalHref(href);

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noreferrer noopener"
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
