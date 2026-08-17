import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteShell } from "@/components/layout/site-shell";
import { sanityFetch, SanityLive } from "@/sanity/live";
import { SETTINGS_QUERY } from "@/sanity/queries/settings";
import { siteUrl } from "@/sanity/env";
import "./globals.css";

export const dynamic = "force-dynamic";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("trusthub-theme");
    var theme = stored || "dark";
    if (theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  } catch (e) {}
})();
`;

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await sanityFetch({ query: SETTINGS_QUERY, stega: false });

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: data?.siteTitle || "TrustHub",
      template: `%s | ${data?.siteTitle || "TrustHub"}`,
    },
    description: data?.seo?.description || data?.tagline || "Trust infrastructure for modern companies.",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { data } = await sanityFetch({ query: SETTINGS_QUERY, stega: false });

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <SiteShell settings={data}>{children}</SiteShell>
        <SanityLive />
      </body>
    </html>
  );
}
