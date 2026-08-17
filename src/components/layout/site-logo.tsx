import { cn } from "@/lib/utils";

export function SiteLogo({
  title = "TrustHub",
  className,
}: {
  title?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8 shrink-0"
        aria-hidden
      >
        <rect width="32" height="32" rx="8" fill="#0f766e" />
        <path
          d="M16 6.4c2.4 1.1 4.7 1.7 8 1.7v8.2c0 5.4-3.4 8.6-8 10.6-4.6-2-8-5.2-8-10.6V8.1c3.3 0 5.6-.6 8-1.7Z"
          fill="#fff"
        />
        <path
          d="M12.4 16.1 15 18.7l5-5.1"
          fill="none"
          stroke="#0f766e"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[1.05rem] font-semibold tracking-tight">
        <span className="text-ink">Trust</span>
        <span className="text-[#0f766e] dark:text-[#2dd4bf]">Hub</span>
      </span>
      <span className="sr-only">{title}</span>
    </span>
  );
}
