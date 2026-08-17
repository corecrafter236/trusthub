import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { CtaButton } from "@/components/ui/cta-button";
import { Heading } from "@/components/ui/heading";
import type { CmsCta } from "@/lib/links";

export function CtaBanner({
  heading,
  subheading,
  cta,
}: {
  heading?: string | null;
  subheading?: string | null;
  cta?: CmsCta;
}) {
  return (
    <section className="py-16 lg:py-24">
      <Container>
        <Reveal className="rounded-[12px] bg-inverse px-8 py-16 text-center text-white sm:px-16 lg:py-20">
          <Heading as="h2" className="text-white">
            {heading}
          </Heading>
          {subheading && (
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-inverse-muted">
              {subheading}
            </p>
          )}
          <div className="mt-10 flex justify-center">
            <CtaButton cta={cta} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
