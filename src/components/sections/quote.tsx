import { Reveal } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity-image";
import { Container } from "@/components/ui/container";
import type { SanityImageSource } from "@sanity/image-url";

export function Quote({
  quote,
  name,
  role,
  company,
  image,
}: {
  quote?: string | null;
  name?: string | null;
  role?: string | null;
  company?: string | null;
  image?: SanityImageSource | null;
}) {
  if (!quote) return null;

  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-3xl text-center">
        <Reveal>
          <p className="mb-8 text-xs font-medium uppercase tracking-[0.22em] text-muted">
            Customer
          </p>
          <blockquote className="text-3xl font-semibold leading-snug text-balance text-ink sm:text-4xl">
            “{quote}”
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-3">
            {image && (
              <SanityImage
                value={image}
                width={64}
                height={64}
                className="h-12 w-12 rounded-full object-cover"
              />
            )}
            <div className="text-left text-sm">
              <p className="font-medium text-ink">{name}</p>
              <p className="text-muted">
                {[role, company].filter(Boolean).join(", ")}
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
