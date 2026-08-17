import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "./env";

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Skip the CDN so Studio publishes show up on the next refresh.
  useCdn: false,
  perspective: "published",
});
