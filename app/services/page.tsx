import Link from "next/link";
import { serviceGroups } from "@/lib/services";
import { pageMeta, whatsapp } from "@/lib/site";
import ContactBand from "../components/ContactBand";
import PageHero from "../components/PageHero";
import Scene from "../components/Scene";
import Steps from "../components/Steps";
import WhatsAppIcon from "../components/WhatsAppIcon";

export const metadata = pageMeta(
  "IT Services for Small and Growing Businesses",
  "Websites, SEO, custom software, AppSheet apps, AI automation, Google Workspace, cloud and IT support from one team in Vadodara, India.",
  "/services",
);

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="IT services for businesses with work to do"
        intro="Eight services, one contact. Take one, or let us look after the whole lot. If you are not sure what you need, describe the problem and we will point you to the right one."
        art={<Scene slug="software-development" />}
        crumbs={[{ name: "Services", href: "/services" }]}
      >
        <a href={whatsapp("Hi MeridianGrid, I am not sure which service I need. ")} className="btn btn-navy"><WhatsAppIcon />Help me choose</a>
      </PageHero>
      <div className="wrap">
        {serviceGroups.map((g) => (
          <section key={g.name} className="grid gap-x-12 gap-y-8 border-b border-line py-14 last:border-0 lg:grid-cols-[1fr_2fr] lg:py-20">
            <h2>{g.name}</h2>
            <ul className="grid gap-10 sm:grid-cols-2">
              {g.items.map((s) => (
                <li key={s.slug}>
                  <h3 className="text-xl font-bold"><Link href={`/services/${s.slug}`} className="underline decoration-teal decoration-2 underline-offset-4 hover:decoration-navy">{s.name}</Link></h3>
                  <p className="mt-2">{s.short}</p>
                  <ul className="mt-3 list-disc pl-5 marker:text-teal-deep">
                    {s.includes.slice(0, 3).map((i) => <li key={i.title}>{i.title}</li>)}
                  </ul>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <Steps />
      <ContactBand />
    </>
  );
}
