import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Crumbs } from "@/components/Chrome";
export const metadata: Metadata = pageMeta({ title: "Terms of Use", description: "Terms of use for the MetronomeMax website and tools.", path: "/terms" });
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Terms of Use", href: "/terms" }]} />
      <section className="content"><h1>Terms of Use</h1>
<p>MetronomeMax is provided as is, free of charge, without warranty. Use it at your own risk. We may change or remove features at any time.</p>
      </section>
    </div>
  );
}
