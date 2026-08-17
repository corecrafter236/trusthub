import { HeroAtmosphere } from "@/components/motion/hero-atmosphere";
import { SplitHeading } from "@/components/motion/split-heading";
import { SanityImage } from "@/components/sanity-image";
import { Container } from "@/components/ui/container";
import { CtaButton } from "@/components/ui/cta-button";
import type { CmsCta } from "@/lib/links";
import { cn } from "@/lib/utils";
import type { SanityImageSource } from "@sanity/image-url";

type HeroProps = {
  eyebrow?: string | null;
  heading?: string | null;
  subheading?: string | null;
  primaryCta?: CmsCta;
  secondaryCta?: CmsCta;
  image?: SanityImageSource | null;
};

export function Hero(props: HeroProps) {
  const hasImage = Boolean(
    props.image &&
      typeof props.image === "object" &&
      "asset" in props.image &&
      props.image.asset,
  );

  return (
    <section className="relative overflow-hidden">
      <HeroAtmosphere />
      <Container
        className={cn(
          "relative py-24 lg:py-36",
          hasImage && "grid items-center gap-16 lg:grid-cols-2",
        )}
      >
        <div
          className={cn(
            "hero-enter",
            !hasImage && "mx-auto max-w-4xl text-center",
          )}
        >
          {props.eyebrow && (
            <p className="mb-6 text-xs font-medium uppercase tracking-[0.22em] text-muted">
              {props.eyebrow}
            </p>
          )}
          <SplitHeading
            text={props.heading}
            className={cn(
              "text-4xl leading-[1.22] sm:text-5xl",
              !hasImage && "mx-auto max-w-3xl",
            )}
          />
          {props.subheading && (
            <p
              className={cn(
                "mt-7 text-lg leading-8 text-muted",
                hasImage ? "max-w-xl" : "mx-auto max-w-2xl",
              )}
            >
              {props.subheading}
            </p>
          )}
          <div
            className={cn(
              "mt-10 flex flex-wrap gap-3",
              !hasImage && "justify-center",
            )}
          >
            <CtaButton cta={props.primaryCta} />
            <CtaButton cta={props.secondaryCta} variant="secondary" />
          </div>
        </div>
        {hasImage && (
          <div className="hero-media overflow-hidden rounded-[12px] bg-surface">
            <SanityImage
              value={props.image}
              width={1200}
              height={900}
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
        )}
      </Container>
    </section>
  );
}
