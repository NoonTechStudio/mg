import Link from "next/link";
import { notFound } from "next/navigation";
import { getGuide, guides } from "@/lib/guides";
import { getService } from "@/lib/services";
import { pageMeta, site } from "@/lib/site";
import ContactBand from "../../components/ContactBand";
import JsonLd from "../../components/JsonLd";
import PageHero from "../../components/PageHero";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const g = getGuide((await params).slug);
  return g ? pageMeta(g.title, g.description, `/guides/${g.slug}`) : {};
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const service = getService(g.service)!;
  const date = new Date(g.published).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

  return (
    <>
      <PageHero title={g.h1} intro={g.intro} crumbs={[{ name: "Guides", href: "/guides" }, { name: g.title, href: `/guides/${g.slug}` }]} />
      <div className="wrap section grid gap-14 lg:grid-cols-[1.9fr_1fr] lg:gap-20">
        <article className="max-w-[68ch] text-lg [&_h2]:mt-12 [&_h2]:text-2xl [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:marker:text-teal-deep">
          <p className="!mt-0 text-base">Published <time dateTime={g.published}>{date}</time> by <Link href="/about" className="link">MeridianGrid</Link></p>
          {g.sections.map((s) => (
            <section key={s.heading}>
              <h2>{s.heading}</h2>
              {s.text?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul>{s.list.map((t) => <li key={t}>{t}</li>)}</ul>}
            </section>
          ))}
        </article>
        <aside>
          <h2 className="text-2xl">Rather have it done for you?</h2>
          <p className="mt-3">{service.short}</p>
          <Link href={`/services/${service.slug}`} className="link mt-2 inline-flex min-h-11 items-center">{service.name}</Link>
          <h2 className="mt-10 text-2xl">More guides</h2>
          <ul className="mt-2">
            {guides.filter((o) => o.slug !== g.slug).map((o) => (
              <li key={o.slug}><Link href={`/guides/${o.slug}`} className="link inline-block py-2.5">{o.title}</Link></li>
            ))}
          </ul>
        </aside>
      </div>
      <ContactBand message={`Hi MeridianGrid, I read your guide "${g.title}" and need help with: `} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: g.h1,
          description: g.description,
          datePublished: g.published,
          image: `${site.url}/opengraph-image`,
          mainEntityOfPage: `${site.url}/guides/${g.slug}`,
          author: { "@id": `${site.url}/#business`, "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@id": `${site.url}/#business` },
        }}
      />
    </>
  );
}
