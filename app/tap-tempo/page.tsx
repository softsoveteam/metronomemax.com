import type { Metadata } from "next";
import Link from "next/link";
import Metronome from "@/components/Metronome";
import { pageMeta } from "@/lib/meta";
import { Crumbs, FaqBlock } from "@/components/Chrome";

export const metadata: Metadata = pageMeta({
  title: "Tap Tempo BPM Counter - Find the BPM of Any Song",
  description: "Free tap tempo BPM counter. Tap the button or press T in time with a song to get its BPM instantly, then check it with the built-in metronome. No sign-up.",
  path: "/tap-tempo",
});
const faq = [
  { q: "How do I find the BPM of a song?", a: "Play the song and tap the button on every beat. After about eight taps the BPM settles. Press Start to check that the click lines up with the track." },
  { q: "Is tap tempo accurate?", a: "It is as accurate as your tapping. Tap steadily for 8 to 16 beats and the average is usually within 1 BPM." },
  { q: "How does tap tempo work?", a: "Tap the button in time with the beat. The tool measures the gap between your last eight taps and converts the average into beats per minute." },
  { q: "How many taps do I need?", a: "Eight or more taps give a stable reading. Tap steadily and the number settles quickly." },
  { q: "Can I use the keyboard?", a: "Yes. Press the T key to tap and the space bar to start or stop the click." },
];
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Tap Tempo", href: "/tap-tempo" }]} />
      <div className="hero"><h1>Tap Tempo BPM Counter</h1><p>Tap the button or press T in time with any song to find its BPM. Use it as a bpm counter, bpm finder or tap bpm tool.</p></div>
      <Metronome initialBpm={100} />
      <section className="content">
        <h2>How to find the BPM of a song</h2>
        <p>Play the song, then tap on every beat. After a few taps the BPM above updates. Press Start to hear a click at that tempo and check that it lines up with the track.</p>
        <p>Need a tempo from a score instead? Use the <Link href="/tempo-markings">tempo markings chart</Link>.</p>
        <FaqBlock items={faq} />
      </section>
    </div>
  );
}
