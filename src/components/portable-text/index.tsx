import { PortableText, type PortableTextComponents } from "next-sanity";
import { SanityImage } from "@/components/sanity-image";

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-10 mb-4 text-2xl font-semibold tracking-tight text-ink">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 text-xl font-semibold text-ink">{children}</h3>
    ),
    normal: ({ children }) => (
      <p className="mb-4 leading-7 text-muted">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-4 border-accent pl-4 text-ink">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const external = /^https?:/.test(href);
      return (
        <a
          href={href}
          className="text-accent underline underline-offset-2"
          {...(external
            ? { target: "_blank", rel: "noreferrer noopener" }
            : {})}
        >
          {children}
        </a>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mb-4 list-disc space-y-2 pl-5 text-muted">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mb-4 list-decimal space-y-2 pl-5 text-muted">{children}</ol>
    ),
  },
  types: {
    image: ({ value }) => (
      <figure className="my-8 overflow-hidden rounded-xl">
        <SanityImage value={value} width={1200} height={720} />
      </figure>
    ),
  },
};

export function PortableTextContent({ value }: { value: unknown }) {
  if (!Array.isArray(value) || value.length === 0) return null;
  return <PortableText value={value} components={components} />;
}
