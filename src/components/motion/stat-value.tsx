"use client";

import { useEffect, useRef, useState } from "react";

function splitStat(value: string) {
  const match = value.trim().match(/^(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;

  return {
    amount: Number(match[1]),
    suffix: match[2],
    decimals: match[1].includes(".") ? match[1].split(".")[1].length : 0,
  };
}

export function StatValue({ value }: { value?: string | null }) {
  const raw = value ?? "";
  const parsed = splitStat(raw);
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(
    parsed ? `0${parsed.suffix}` : raw,
  );

  useEffect(() => {
    const parts = splitStat(raw);
    if (!parts) {
      setDisplay(raw);
      return;
    }

    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(raw);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();

        const start = performance.now();
        const duration = 1400;
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          const eased = 1 - (1 - progress) ** 3;
          const current = parts.amount * eased;
          setDisplay(
            `${parts.decimals ? current.toFixed(parts.decimals) : Math.round(current)}${parts.suffix}`,
          );
          if (progress < 1) frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [raw]);

  if (!parsed) return raw;
  return <span ref={ref}>{display}</span>;
}
