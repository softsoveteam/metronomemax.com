import type { Metadata } from "next";
import { Crumbs } from "@/components/Chrome";
export const metadata: Metadata = { title: "About MetronomeLab", description: "MetronomeLab is a free online metronome built for accurate timing and simple practice.", alternates: { canonical: "/about" } };
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "About MetronomeLab", href: "/about" }]} />
      <section className="content"><h1>About MetronomeLab</h1>
<p>MetronomeLab is a free online metronome for musicians. We built it to be accurate, fast and easy to use on any device, with no sign-up.</p><p>The click engine uses the Web Audio clock so tempo stays steady. We plan to add more practice tools over time.</p>
      </section>
    </div>
  );
}
