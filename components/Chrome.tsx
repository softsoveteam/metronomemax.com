import Link from "next/link";
import { SITE } from "@/lib/site";

export function Header() {
  return (
    <header className="site"><div className="wrap">
      <Link href="/" className="logo">Metronome<b>Max</b></Link>
      <nav className="main" aria-label="Main">
        <Link href="/">Metronome</Link>
        <Link href="/tap-tempo">Tap Tempo</Link>
        <Link href="/tempo-markings">Tempo Markings</Link>
        <Link href="/about">About</Link>
      </nav>
    </div></header>
  );
}
export function Footer() {
  return (
    <footer className="site"><div className="wrap">
      <p><Link href="/">Metronome</Link><Link href="/tap-tempo">Tap Tempo</Link><Link href="/tempo-markings">Tempo Markings</Link>
      <Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></p>
      <p>&copy; {new Date().getFullYear()} {SITE.name}. Free online metronome for musicians.</p>
    </div></footer>
  );
}
export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
export function Crumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        {items.map((it, i) => (<span key={it.href}>{i > 0 && " / "}{i < items.length - 1 ? <Link href={it.href}>{it.name}</Link> : it.name}</span>))}
      </nav>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: SITE.url + it.href })) }} />
    </>
  );
}
export function FaqBlock({ items }: { items: { q: string; a: string }[] }) {
  return (
    <>
      <h2>Frequently asked questions</h2>
      {items.map((f) => (<details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>))}
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage",
        mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    </>
  );
}
