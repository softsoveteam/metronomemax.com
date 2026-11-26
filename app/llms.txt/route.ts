import { SITE, ALL_BPMS } from "@/lib/site";
export const revalidate = 86400;
export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

MetronomeMax is a free browser-based metronome. It uses the Web Audio API for accurate timing and requires no sign-up.

## Main pages
- [Online Metronome](${SITE.url}/): the main metronome tool, BPM 20-300, time signatures, subdivisions, accents
- [Tap Tempo](${SITE.url}/tap-tempo): find the BPM of a song by tapping
- [Tempo Markings Chart](${SITE.url}/tempo-markings): Italian tempo terms mapped to BPM

## BPM pages
- [${ALL_BPMS[0]} to ${ALL_BPMS[ALL_BPMS.length - 1]} BPM metronome pages](${SITE.url}/metronome/120): one page per BPM, e.g. /metronome/120

## Optional
- [About](${SITE.url}/about)
- [Sitemap](${SITE.url}/sitemap.xml)
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8" } });
}
