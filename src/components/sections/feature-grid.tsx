import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

type Feature = {
  _key?: string;
  title?: string | null;
  description?: string | null;
};

export function FeatureGrid({
  heading,
  intro,
  items,
}: {
  heading?: string | null;
  intro?: string | null;
  items?: Feature[] | null;
}) {
  return (
    <section className="py-20 lg:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          {heading && <Heading className="text-balance">{heading}</Heading>}
          {intro && <p className="mt-5 text-lg leading-8 text-muted">{intro}</p>}
        </Reveal>
        {items && items.length > 0 && (
          <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal as="li" key={item._key} delay={index * 90}>
                <div className="lift group h-full rounded-[12px] bg-surface-muted p-8">
                  <p className="mb-8 text-xs tracking-[0.18em] text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {item.description}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
