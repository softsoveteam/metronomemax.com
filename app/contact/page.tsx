import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { Crumbs } from "@/components/Chrome";
export const metadata: Metadata = pageMeta({ title: "Contact", description: "Contact MetronomeMax for feedback, bug reports and business enquiries.", path: "/contact" });
export default function Page() {
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: "Contact", href: "/contact" }]} />
      <section className="content"><h1>Contact</h1>
<p>Questions or feedback? Email <a href="mailto:hello@metronomemax.com">hello@metronomemax.com</a>. TODO: confirm this mailbox exists before launch.</p>
      </section>
    </div>
  );
}
