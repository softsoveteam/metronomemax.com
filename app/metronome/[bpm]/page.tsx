import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Metronome from "@/components/Metronome";
import { Crumbs, FaqBlock } from "@/components/Chrome";
import { ALL_BPMS, markingFor } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return ALL_BPMS.map((b) => ({ bpm: String(b) })); }

function parse(p: string) { const n = Number(p); return Number.isInteger(n) && n >= 40 && n <= 300 ? n : null; }

export async function generateMetadata({ params }: { params: Promise<{ bpm: string }> }): Promise<Metadata> {
  const n = parse((await params).bpm);
  if (!n) return {};
  const m = markingFor(n);
  return {
    title: `${n} BPM Metronome - Free Online Click at ${n} Beats Per Minute`,
    description: `Free ${n} BPM metronome. Practice at ${n} beats per minute (${m.name}) with accurate timing, time signatures and subdivisions. Start instantly in your browser.`,
    alternates: { canonical: `/metronome/${n}` },
  };
}

export default async function Page({ params }: { params: Promise<{ bpm: string }> }) {
  const n = parse((await params).bpm);
  if (!n) notFound();
  const m = markingFor(n);
  const ms = Math.round(60000 / n);
  const near = [n - 10, n - 5, n + 5, n + 10].filter((x) => x >= 40 && x <= 300);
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
        <p>{n} BPM is a {m.name.toLowerCase()} tempo ({m.min}-{m.max} BPM). {m.note}. At this speed each quarter note lasts {ms} milliseconds, a full bar of 4/4 lasts {((ms * 4) / 1000).toFixed(2)} seconds.</p>
        <h2>Nearby tempos</h2>
        <div className="bpmlinks">{near.map((b) => (<Link key={b} href={`/metronome/${b}`}>{b} BPM</Link>))}</div>
        <p><Link href="/">Back to the main online metronome</Link> or find a song&apos;s tempo with <Link href="/tap-tempo">tap tempo</Link>.</p>
        <FaqBlock items={faq} />
      </section>
    </div>
  );
}
