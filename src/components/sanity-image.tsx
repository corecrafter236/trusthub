import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { urlFor } from "@/sanity/image";
import { cn } from "@/lib/utils";

type SanityImageProps = {
  value?: SanityImageSource | null;
  alt?: string;
  width?: number;
  height?: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

function hasAsset(value: SanityImageSource | null | undefined) {
  return Boolean(
    value && typeof value === "object" && "asset" in value && value.asset,
  );
}

export function SanityImage({
  value,
  alt = "",
  width = 1200,
  height,
  className,
  priority,
  sizes,
}: SanityImageProps) {
  if (!hasAsset(value)) return null;

  const resolvedHeight = height ?? Math.round(width / 1.5);
  const src = urlFor(value as SanityImageSource)
    .width(width)
    .height(resolvedHeight)
    .fit("crop")
    .auto("format")
    .url();

  const imageAlt =
    alt ||
    (typeof value === "object" && value && "alt" in value
      ? String(value.alt || "")
      : "");

  return (
    <Image
      src={src}
      alt={imageAlt}
      width={width}
      height={resolvedHeight}
      className={cn("h-auto w-full object-cover", className)}
      priority={priority}
      sizes={sizes}
    />
  );
}
