import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Metronome from "@/components/Metronome";
import { pageMeta } from "@/lib/meta";
import { Crumbs, FaqBlock, JsonLd } from "@/components/Chrome";
import { GUIDES } from "@/lib/guides";
import { SITE } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() { return GUIDES.map((g) => ({ slug: g.slug })); }
const find = (s: string) => GUIDES.find((g) => g.slug === s);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = find((await params).slug);
  if (!g) return {};
  return pageMeta({ title: g.title, description: g.desc, path: `/${g.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const g = find((await params).slug);
  if (!g) notFound();
  return (
    <div className="wrap">
      <Crumbs items={[{ name: "Metronome", href: "/" }, { name: g.h1, href: `/${g.slug}` }]} />
      <div className="hero"><h1>{g.h1}</h1><p>{g.intro}</p></div>
      <Metronome initialBpm={80} compact />
      <section className="content">
        {g.sections.map((s) => (<div key={s.h}><h2>{s.h}</h2>{s.p.map((t, i) => <p key={i}>{t}</p>)}</div>))}
        <h2>Keep going</h2>
        <p>Try the <Link href="/">online metronome</Link>, find a song&apos;s tempo with <Link href="/tap-tempo">tap tempo</Link>, or check the <Link href="/tempo-markings">tempo markings chart</Link>.</p>
        <FaqBlock items={g.faq} />
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: g.h1, description: g.desc, mainEntityOfPage: `${SITE.url}/${g.slug}`, publisher: { "@type": "Organization", name: SITE.name } }} />
    </div>
  );
}
