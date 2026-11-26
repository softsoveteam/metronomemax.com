import Link from "next/link";
import Metronome from "@/components/Metronome";
import { FaqBlock, JsonLd } from "@/components/Chrome";
import { PAGE_BPMS } from "@/lib/bpm";
import { GUIDES } from "@/lib/guides";
import { FAQ, SITE, TEMPO_MARKINGS } from "@/lib/site";

import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Metronome Online - Free Metronome, Tap Tempo | MetronomeMax",
  description: "Free online metronome with BPM 20-300, tap tempo, time signatures, subdivisions and accents. Accurate Web Audio timing, works on phone and desktop, no sign-up.",
  path: "/",
});

export default function Home() {
  return (
    <div className="wrap">
      <div className="hero">
        <h1>Online Metronome</h1>
        <p>A free, accurate metronome that runs in your browser. Set the BPM, pick a time signature, add subdivisions and start playing in time. No download, no sign-up.</p>
      </div>
      <Metronome initialBpm={120} />

      <section className="content">
        <h2>What is a metronome?</h2>
        <p>A metronome is a device that keeps a steady pulse so you can practice rhythm and tempo. It clicks at a set number of beats per minute (BPM). Drummers, guitarists, pianists, singers and producers use one to build timing, learn new pieces slowly and bring them up to speed.</p>
        <p>MetronomeMax is a modern online metronome. It uses the Web Audio clock for tight timing, so the click stays even on phones, tablets and laptops.</p>

        <h2>How to use this online metronome</h2>
        <ol>
          <li><strong>Set the tempo.</strong> Drag the slider, use the plus and minus buttons, press the arrow keys, or tap the Tap tempo button in time with a song.</li>
          <li><strong>Choose a time signature.</strong> Pick 2/4, 3/4, 4/4, 5/4, 6/8 or 7/8. Beat one is accented so you always know where the bar starts.</li>
          <li><strong>Add subdivisions.</strong> Switch to eighth notes, triplets or sixteenth notes to feel the space between the beats.</li>
          <li><strong>Press Start.</strong> Use the space bar for quick start and stop while your hands are on your instrument.</li>
        </ol>

        <h2>Features</h2>
        <div className="grid">
          <div className="card"><h3>Accurate timing</h3><p>Beats are scheduled on the audio clock with a look-ahead scheduler, not a plain timer.</p></div>
          <div className="card"><h3>20 to 300 BPM</h3><p>Covers everything from slow ballads and warm-ups to fast double-time passages.</p></div>
          <div className="card"><h3>Tap tempo</h3><p>Find the BPM of any song by tapping along. The last eight taps are averaged.</p></div>
          <div className="card"><h3>Subdivisions</h3><p>Quarter notes, eighths, triplets and sixteenths for rhythm and groove work.</p></div>
          <div className="card"><h3>Accent and sounds</h3><p>Three click sounds, adjustable volume and an accented first beat.</p></div>
          <div className="card"><h3>Keyboard and touch</h3><p>Shortcuts for desktop and large controls for phones and tablets.</p></div>
        </div>

        <h2>Who uses a metronome?</h2>
        <h3>Guitarists and bassists</h3>
        <p>Practice riffs, scales and chord changes at a slow tempo, then raise the BPM in small steps. Use triplets to work on shuffles and blues feels.</p>
        <h3>Drummers</h3>
        <p>Lock in rudiments, fills and groove patterns. Use sixteenth-note subdivisions to keep fast hi-hat patterns even.</p>
        <h3>Pianists and classical players</h3>
        <p>Match the tempo marking in your score. Check the <Link href="/tempo-markings">tempo markings chart</Link> to turn Adagio, Andante or Allegro into a BPM.</p>
        <h3>Singers, producers and DJs</h3>
        <p>Find the tempo of a track with <Link href="/tap-tempo">tap tempo</Link>, set a click for recording or match tempos between songs.</p>

        <h2>Practice tips that work</h2>
        <ul>
          <li>Start slower than you think you need to. Accuracy first, speed second.</li>
          <li>Raise the tempo by 4 to 5 BPM only after three clean repetitions.</li>
          <li>Practice with the click on beats 2 and 4 by muting the other beats in your head.</li>
          <li>Record yourself against the click and listen for rushing or dragging.</li>
          <li>Keep sessions short and focused, 10 to 15 minutes per passage.</li>
        </ul>

        <h2>Common tempo markings</h2>
        <table>
          <thead><tr><th>Marking</th><th>BPM</th><th>Feel</th></tr></thead>
          <tbody>{TEMPO_MARKINGS.slice(0, 8).map((m) => (<tr key={m.name}><td>{m.name}</td><td>{m.min}-{m.max}</td><td>{m.note}</td></tr>))}</tbody>
        </table>
        <p><Link href="/tempo-markings">See the full tempo markings guide</Link>.</p>

        <h2>Popular metronome speeds</h2>
        <div className="bpmlinks">
          {PAGE_BPMS.map((b) => (<Link key={b} href={`/metronome/${b}`}>{b} BPM</Link>))}
        </div>

        <h2>Metronome guides</h2>
        <div className="bpmlinks">{GUIDES.map((g) => (<Link key={g.slug} href={`/${g.slug}`}>{g.h1}</Link>))}</div>

        <FaqBlock items={FAQ} />
      </section>

      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "MetronomeMax Online Metronome",
        url: SITE.url, applicationCategory: "MusicApplication", operatingSystem: "Any (web browser)",
        description: SITE.description, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: ["Adjustable BPM 20-300", "Time signatures", "Subdivisions", "Tap tempo", "Accent beat"] }} />
    </div>
  );
}
