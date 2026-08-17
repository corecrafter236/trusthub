import { Reveal } from "@/components/motion/reveal";
import { PortableTextContent } from "@/components/portable-text";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export function RichText({
  heading,
  content,
}: {
  heading?: string | null;
  content?: unknown;
}) {
  return (
    <section className="py-16 lg:py-24">
      <Container className="max-w-3xl">
        <Reveal>
          {heading && <Heading className="mb-8">{heading}</Heading>}
          <PortableTextContent value={content} />
        </Reveal>
      </Container>
    </section>
  );
}
