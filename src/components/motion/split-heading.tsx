import { cn } from "@/lib/utils";

export function SplitHeading({
  as: Tag = "h1",
  text,
  className,
}: {
  as?: "h1" | "h2";
  text?: string | null;
  className?: string;
}) {
  if (!text) return null;

  return (
    <Tag className={cn("split-heading font-semibold tracking-tight text-ink", className)}>
      {text.split(/\s+/).map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="split-word"
          style={{ ["--i" as string]: index }}
        >
          <span className="split-word-inner">{word}</span>
          {index < text.split(/\s+/).length - 1 ? "\u00a0" : null}
        </span>
      ))}
    </Tag>
  );
}
