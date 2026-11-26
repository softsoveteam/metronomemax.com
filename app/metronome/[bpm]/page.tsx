import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Metronome from "@/components/Metronome";
import { pageMeta } from "@/lib/meta";
import { Crumbs, FaqBlock } from "@/components/Chrome";
import { markingFor } from "@/lib/site";
import { BPM_PAGES, PAGE_BPMS } from "@/lib/bpm";

export const dynamicParams = false;
export function generateStaticParams() { return PAGE_BPMS.map((b) => ({ bpm: String(b) })); }

function parse(p: string) { const n = Number(p); return n in BPM_PAGES ? n : null; }

export async function generateMetadata({ params }: { params: Promise<{ bpm: string }> }): Promise<Metadata> {
  const n = parse((await params).bpm);
  if (!n) return {};
  const m = markingFor(n);
  return pageMeta({
    title: `${n} BPM Metronome - Free Online Click (${m.name})`,
    description: `Free ${n} BPM metronome: ${BPM_PAGES[n].feel}. Typical for ${BPM_PAGES[n].styles}. Start the click instantly in your browser, no sign-up.`,
    path: `/metronome/${n}`,
  });
}

export default async function Page({ params }: { params: Promise<{ bpm: string }> }) {
  const n = parse((await params).bpm);
  if (!n) notFound();
  const m = markingFor(n);
  const ms = Math.round(60000 / n);
  const near = PAGE_BPMS.filter((x) => x !== n && Math.abs(x - n) <= 30);
  const d = BPM_PAGES[n];
  const faq = [
    { q: `How fast is ${n} BPM?`, a: `${n} BPM means ${n} beats every minute, or one beat every ${ms} milliseconds. It falls in the ${m.name} range (${m.note.toLowerCase()}).` },
    { q: `What songs are around ${n} BPM?`, a: `Tempo varies by version, so tap along with the track on our tap tempo page to confirm its exact BPM before practicing at ${n} BPM.` },
    { q: `How do I practice at ${n} BPM?`, a: `Start the metronome, play on every beat, then move to eighth notes or sixteenth notes using the subdivision buttons. If ${n} BPM is too fast, drop 10 BPM and build back up.` },
  ];
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: `${n} BPM`, href: `/metronome/${n}` }]} />
      <div className="hero">
        <h1>{n} BPM Metronome</h1>
        <p>Practice at {n} beats per minute. One beat every {ms} ms, tempo marking: {m.name}.</p>
      </div>
      <Metronome initialBpm={n} />
      <section className="content">
        <h2>About {n} BPM</h2>
        <p>{n} BPM is {d.feel}, in the {m.name.toLowerCase()} range ({m.min}-{m.max} BPM). At this speed each quarter note lasts {ms} milliseconds, a full bar of 4/4 lasts {((ms * 4) / 1000).toFixed(2)} seconds.</p>
        <h2>Music around {n} BPM</h2>
        <p>Typical styles: {d.styles}.</p>
        <h2>How to practice at {n} BPM</h2>
        <p>{d.use}</p>
        <p>{d.tip}</p>
        <h2>Nearby tempos</h2>
        <div className="bpmlinks">{near.map((b) => (<Link key={b} href={`/metronome/${b}`}>{b} BPM</Link>))}</div>
        <p><Link href="/">Back to the main online metronome</Link> or find a song&apos;s tempo with <Link href="/tap-tempo">tap tempo</Link>.</p>
        <FaqBlock items={faq} />
      </section>
    </div>
  );
}
