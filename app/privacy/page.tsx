import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Crumbs } from "@/components/Chrome";
export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How MetronomeMax handles data: no accounts, no audio uploads, minimal analytics.", path: "/privacy" });
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Privacy Policy", href: "/privacy" }]} />
      <section className="content"><h1>Privacy Policy</h1>
<p>The metronome runs locally in your browser. We do not collect audio and we do not require an account. We may use privacy-friendly analytics and advertising partners, which can set cookies. Update this page with the final analytics and ad providers before launch.</p>
      </section>
    </div>
  );
}
