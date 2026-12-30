import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { guides } from "@/lib/guides";
import { getService, services } from "@/lib/services";
import { pageMeta, site, whatsapp } from "@/lib/site";
import { clients } from "@/lib/work";
import ContactBand from "../../components/ContactBand";
import Faqs from "../../components/Faqs";
import JsonLd from "../../components/JsonLd";
import PageHero from "../../components/PageHero";
import Scene from "../../components/Scene";
import Steps from "../../components/Steps";
import WhatsAppIcon from "../../components/WhatsAppIcon";
import WorkCard from "../../components/WorkCard";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const s = getService((await params).slug);
  return s ? pageMeta(s.title, s.description, `/services/${s.slug}`) : {};
}

export default async function ServicePage({ params }: Props) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const guide = guides.find((g) => g.service === s.slug);
  const message = `Hi MeridianGrid, I need help with ${s.name}. `;

  return (
    <>
      <PageHero
        title={s.h1}
        intro={s.intro}
        art={<Scene slug={s.slug} />}
        crumbs={[{ name: "Services", href: "/services" }, { name: s.name, href: `/services/${s.slug}` }]}
      >
        <a href={whatsapp(message)} className="btn btn-navy"><WhatsAppIcon />Ask about this</a>
        <Link href={`/contact?service=${s.slug}`} className="btn btn-line">Request a quote</Link>
      </PageHero>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2>You probably need this if</h2>
          <ul className="border-t border-line">
            {s.signs.map((t) => (
              <li key={t} className="flex gap-4 border-b border-line py-4 text-lg text-navy">
                <Check className="mt-1 size-5 shrink-0 text-teal-deep" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap">
          <h2>What we do</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {s.includes.map((i) => (
              <div key={i.title}>
                <dt className="text-lg font-bold text-navy">{i.title}</dt>
                <dd className="mt-1.5">{i.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {s.slug === "web-design" && (
        <section className="section">
          <div className="wrap">
            <h2>Websites we have built</h2>
            <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {clients.slice(0, 3).map((c) => <WorkCard key={c.name} client={c} />)}
            </div>
          </div>
        </section>
      )}

      <Steps />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2>Common questions</h2>
            {guide && <p className="mt-5">Free guide: <Link href={`/guides/${guide.slug}`} className="link">{guide.title}</Link></p>}
          </div>
          <Faqs items={s.faqs} />
        </div>
        <div className="wrap mt-16">
          <h2 className="text-2xl">Often needed together</h2>
          <ul className="mt-6 grid gap-6 sm:grid-cols-3">
            {s.related.map((slug) => {
              const r = getService(slug)!;
              return (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="link text-lg">{r.name}</Link>
                  <p className="mt-1">{r.short}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <ContactBand message={message} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          serviceType: s.name,
          description: s.description,
          url: `${site.url}/services/${s.slug}`,
          provider: { "@id": `${site.url}/#business` },
          areaServed: ["Vadodara", "India", "Worldwide"],
        }}
      />
    </>
  );
}
