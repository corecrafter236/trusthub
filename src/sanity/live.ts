import { defineLive } from "next-sanity/live";
import type { QueryParams } from "next-sanity";
import { client } from "./client";

const token = process.env.SANITY_API_READ_TOKEN || false;

const live = defineLive({
  client,
  serverToken: token,
  browserToken: token,
});

export const { SanityLive } = live;

export async function sanityFetch<const Query extends string>({
  query,
  params = {},
  stega = false,
  perspective = "published",
}: {
  query: Query;
  params?: QueryParams;
  stega?: boolean;
  perspective?: "published" | "drafts" | "raw";
}) {
  const data = await client.fetch(query, params, {
    perspective,
    stega,
    cache: "no-store",
  });

  return { data };
}
