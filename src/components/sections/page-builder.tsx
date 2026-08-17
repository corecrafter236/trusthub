import { CtaBanner } from "@/components/sections/cta-banner";
import { Faq } from "@/components/sections/faq";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Hero } from "@/components/sections/hero";
import { LogoBar } from "@/components/sections/logo-bar";
import { Quote } from "@/components/sections/quote";
import { RichText } from "@/components/sections/rich-text";
import { Stats } from "@/components/sections/stats";

type Section = {
  _type: string;
  _key: string;
};

export function PageBuilder({
  sections,
}: {
  sections?: readonly Section[] | null;
}) {
  if (!sections?.length) return null;

  return (
    <>
      {sections.map((section) => {
        const props = section as Section & Record<string, unknown>;
        switch (section._type) {
          case "hero":
            return <Hero key={section._key} {...props} />;
          case "logoBar":
            return <LogoBar key={section._key} {...props} />;
          case "featureGrid":
            return <FeatureGrid key={section._key} {...props} />;
          case "stats":
            return <Stats key={section._key} {...props} />;
          case "quote":
            return <Quote key={section._key} {...props} />;
          case "ctaBanner":
            return <CtaBanner key={section._key} {...props} />;
          case "faq":
            return <Faq key={section._key} {...props} />;
          case "richText":
            return <RichText key={section._key} {...props} />;
          default:
            return null;
        }
      })}
    </>
  );
}
