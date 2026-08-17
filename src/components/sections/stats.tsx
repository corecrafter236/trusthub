import { Reveal } from "@/components/motion/reveal";
import { StatValue } from "@/components/motion/stat-value";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

type Stat = {
  _key?: string;
  value?: string | null;
  label?: string | null;
};

export function Stats({
  heading,
  items,
}: {
  heading?: string | null;
  items?: Stat[] | null;
}) {
  if (!items?.length) return null;

  return (
    <section className="bg-inverse py-20 text-white lg:py-28">
      <Container>
        {heading && (
          <Reveal>
            <Heading as="h2" className="mb-14 text-center text-white">
              {heading}
            </Heading>
          </Reveal>
        )}
        <dl className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => (
            <Reveal key={item._key} delay={index * 100} className="text-center">
              <dd className="text-5xl font-semibold tracking-tight">
                <StatValue value={item.value} />
              </dd>
              <dt className="mt-3 text-sm text-inverse-muted">{item.label}</dt>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
