import { EmptyState } from "@/components/empty-state";

export default function NotFound() {
  return (
    <EmptyState
      title="Page not found"
      body="That URL is not in Sanity. Check the slug in Studio, or go back to Home."
    />
  );
}
