import type { Metadata } from "next";
import Link from "next/link";
import Metronome from "@/components/Metronome";
import { Crumbs, FaqBlock } from "@/components/Chrome";

export const metadata: Metadata = {
  title: "Tap Tempo - Find the BPM of Any Song",
  description: "Free tap tempo tool. Tap along to a song and get its BPM instantly, then practice at that tempo with the built-in metronome.",
  alternates: { canonical: "/tap-tempo" },
};
const faq = [
  { q: "How does tap tempo work?", a: "Tap the button in time with the beat. The tool measures the gap between your last eight taps and converts the average into beats per minute." },
  { q: "How many taps do I need?", a: "Eight or more taps give a stable reading. Tap steadily and the number settles quickly." },
  { q: "Can I use the keyboard?", a: "Yes. Press the T key to tap and the space bar to start or stop the click." },
];
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Tap Tempo", href: "/tap-tempo" }]} />
      <div className="hero"><h1>Tap Tempo</h1><p>Tap the button or press T in time with any song to find its BPM.</p></div>
      <Metronome initialBpm={100} />
      <section className="content">
        <h2>Find the BPM of a song</h2>
        <p>Play the song, then tap on every beat. After a few taps the BPM above updates. Press Start to hear a click at that tempo and check that it lines up with the track.</p>
        <p>Need a tempo from a score instead? Use the <Link href="/tempo-markings">tempo markings chart</Link>.</p>
        <FaqBlock items={faq} />
      </section>
    </div>
  );
}
