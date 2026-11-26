import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Crumbs } from "@/components/Chrome";
export const metadata: Metadata = pageMeta({ title: "About", description: "MetronomeMax is a free online metronome built for accurate timing and simple practice.", path: "/about" });
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "About MetronomeMax", href: "/about" }]} />
      <section className="content"><h1>About MetronomeMax</h1>
<p>MetronomeMax is a free online metronome for musicians. We built it to be accurate, fast and easy to use on any device, with no sign-up.</p><p>The click engine uses the Web Audio clock so tempo stays steady. We plan to add more practice tools over time.</p>
      </section>
    </div>
  );
}
