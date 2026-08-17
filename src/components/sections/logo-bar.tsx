import { Reveal } from "@/components/motion/reveal";
import { SanityImage } from "@/components/sanity-image";
import { Container } from "@/components/ui/container";
import type { SanityImageSource } from "@sanity/image-url";

type Logo = {
  _key?: string;
  alt?: string | null;
  href?: string | null;
  image?: SanityImageSource | null;
};

export function LogoBar({
  heading,
  logos,
}: {
  heading?: string | null;
  logos?: Logo[] | null;
}) {
  if (!logos?.length) return null;

  return (
    <section className="py-16">
      <Container>
        {heading && (
          <Reveal>
            <p className="mb-8 text-center text-sm font-medium uppercase tracking-wide text-muted">
              {heading}
            </p>
          </Reveal>
        )}
        <ul className="flex flex-wrap items-center justify-center gap-10">
          {logos.map((logo, index) => {
            const image = (
              <SanityImage
                value={logo.image}
                alt={logo.alt || ""}
                width={160}
                height={48}
                className="h-8 w-auto opacity-60 grayscale transition-[opacity,filter] duration-700 group-hover:opacity-100 group-hover:grayscale-0"
              />
            );

            return (
              <Reveal as="li" key={logo._key} delay={index * 50} className="group">
                {logo.href ? (
                  <a href={logo.href} target="_blank" rel="noreferrer">
                    {image}
                  </a>
                ) : (
                  image
                )}
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
