import { Container } from "@/components/ui/container";

export function EmptyState({
  title,
  body,
}: {
  title: string;
  body: string;
}) {
  return (
    <Container className="py-24">
      <div className="rounded-2xl border border-dashed border-border bg-surface p-10">
        <h1 className="text-2xl font-semibold text-ink">{title}</h1>
        <p className="mt-3 max-w-xl text-muted">{body}</p>
      </div>
    </Container>
  );
}
