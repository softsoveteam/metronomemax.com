import type { MetadataRoute } from "next";
import { ALL_BPMS, SITE } from "@/lib/site";

// Regenerated at most once a day, so lastModified refreshes daily.
export const revalidate = 86400;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const core = ["", "/tap-tempo", "/tempo-markings", "/about", "/contact", "/privacy", "/terms"];
  return [
    ...core.map((p) => ({ url: SITE.url + p, lastModified: now, changeFrequency: (p === "" ? "daily" : "weekly") as "daily" | "weekly", priority: p === "" ? 1 : p === "/tap-tempo" ? 0.9 : 0.6 })),
    ...ALL_BPMS.map((b) => ({ url: `${SITE.url}/metronome/${b}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
