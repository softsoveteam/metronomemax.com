import type { Metadata } from "next";
import { SITE } from "./site";

// Builds per-page metadata: canonical, hreflang-ready alternates (add locales to LOCALES later), unique OG/Twitter.
export const LOCALES: string[] = ["en"];

export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const url = SITE.url + path;
  const languages: Record<string, string> = { "x-default": url };
  for (const l of LOCALES) languages[l] = l === "en" ? url : `${SITE.url}/${l}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: "website", siteName: SITE.name, url, title, description, locale: "en_US" },
    twitter: { card: "summary_large_image", title, description },
  };
}
