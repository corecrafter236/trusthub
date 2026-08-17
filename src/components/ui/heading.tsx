import { cn } from "@/lib/utils";

export function Heading({
  as: Tag = "h2",
  children,
  className,
}: {
  as?: "h1" | "h2" | "h3";
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Tag
      className={cn(
        "tracking-tight text-ink",
        Tag === "h1" &&
          "text-4xl font-semibold leading-[1.2] sm:text-5xl",
        Tag === "h2" &&
          "text-3xl font-semibold leading-[1.25] sm:text-4xl",
        Tag === "h3" && "text-xl font-medium sm:text-2xl",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
