import type { Metadata } from "next";
import Link from "next/link";
import { Crumbs, FaqBlock } from "@/components/Chrome";
import { TEMPO_MARKINGS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tempo Markings Chart - Adagio, Andante, Allegro in BPM",
  description: "Complete tempo markings chart: Largo, Adagio, Andante, Moderato, Allegro, Presto and more with BPM ranges and examples.",
  alternates: { canonical: "/tempo-markings" },
};
const faq = [
  { q: "What BPM is Allegro?", a: "Allegro is roughly 120 to 156 BPM." },
  { q: "What BPM is Andante?", a: "Andante is a walking pace, roughly 76 to 108 BPM." },
  { q: "Are tempo markings exact?", a: "No. They are ranges and the exact BPM depends on the composer, the era and the performer." },
];
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Tempo Markings", href: "/tempo-markings" }]} />
      <div className="hero"><h1>Tempo Markings Chart</h1><p>Turn Italian tempo words into BPM, then try them on the metronome.</p></div>
      <section className="content">
        <table>
          <thead><tr><th>Marking</th><th>BPM range</th><th>Character</th><th>Try it</th></tr></thead>
          <tbody>{TEMPO_MARKINGS.map((m) => (
            <tr key={m.name}><td>{m.name}</td><td>{m.min}-{m.max}</td><td>{m.note}</td>
              <td><Link href={`/metronome/${Math.max(40, Math.round((m.min + m.max) / 2))}`}>Open metronome</Link></td></tr>))}
          </tbody>
        </table>
        <FaqBlock items={faq} />
      </section>
    </div>
  );
}
