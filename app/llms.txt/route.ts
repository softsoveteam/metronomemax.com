import { SITE } from "@/lib/site";
import { PAGE_BPMS } from "@/lib/bpm";
import { GUIDES } from "@/lib/guides";
export const revalidate = 86400;
export function GET() {
  const guides = GUIDES.map((g) => `- [${g.h1}](${SITE.url}/${g.slug}): ${g.desc}`).join("\n");
  const bpms = PAGE_BPMS.map((b) => `- [${b} BPM metronome](${SITE.url}/metronome/${b})`).join("\n");
  const body = `# ${SITE.name}

> ${SITE.description}

MetronomeMax is a free browser-based metronome. It uses the Web Audio API for accurate timing and requires no sign-up.

## Main pages
- [Online Metronome](${SITE.url}/): the main tool, BPM 20-300, time signatures, subdivisions, accents
- [Tap Tempo](${SITE.url}/tap-tempo): find the BPM of a song by tapping
- [Tempo Markings Chart](${SITE.url}/tempo-markings): Italian tempo terms mapped to BPM

## Guides
${guides}

## BPM pages
${bpms}

## Optional
- [About](${SITE.url}/about)
- [Sitemap](${SITE.url}/sitemap.xml)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
