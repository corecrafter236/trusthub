import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

type FaqItem = {
  _key?: string;
  question?: string | null;
  answer?: string | null;
};

export function Faq({
  heading,
  items,
}: {
  heading?: string | null;
  items?: FaqItem[] | null;
}) {
  if (!items?.length) return null;

  return (
    <section className="py-20 lg:py-28">
      <Container className="max-w-3xl">
        {heading && (
          <Reveal>
            <Heading className="mb-12 text-center text-balance">{heading}</Heading>
          </Reveal>
        )}
        <dl className="divide-y divide-border">
          {items.map((item, index) => (
            <Reveal key={item._key} delay={index * 70} className="py-6">
              <dt className="text-lg text-ink">{item.question}</dt>
              <dd className="mt-2 leading-7 text-muted">{item.answer}</dd>
            </Reveal>
          ))}
        </dl>
      </Container>
    </section>
  );
}
