import { getService } from "@/lib/services";
import { pageMeta, site, whatsapp } from "@/lib/site";
import PageHero from "../components/PageHero";
import ContactForm from "./ContactForm";

export const metadata = pageMeta(
  "Contact Us for a Free Quote",
  "Describe your IT problem or project and get a written quote. WhatsApp +91 80004 03090 or email hello@meridiangrid.in. Vadodara, India, working worldwide.",
  "/contact",
);

const row = "border-b border-line py-4";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const slug = typeof service === "string" ? getService(service)?.slug : undefined;

  return (
    <>
      <PageHero
        title="What can we solve for you?"
        intro="Write it the way you would say it to a friend. Asking is free, and we will tell you if you do not need us."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-20">
          <ContactForm canEmail={Boolean(process.env.RESEND_API_KEY)} service={slug ?? ""} />
          <div>
            <h2 className="text-2xl">Or contact us directly</h2>
            <dl className="mt-4 border-t border-line [&_dt]:font-semibold [&_dt]:text-navy">
              <div className={row}><dt>WhatsApp</dt><dd><a href={whatsapp()} className="link inline-block py-1 text-lg">{site.phone}</a></dd></div>
              <div className={row}><dt>Phone</dt><dd><a href={site.phoneHref} className="link inline-block py-1 text-lg">{site.phone}</a></dd></div>
              <div className={row}><dt>Email</dt><dd><a href={`mailto:${site.email}`} className="link inline-block py-1 text-lg">{site.email}</a></dd></div>
              <div className={row}><dt>Hours</dt><dd>{site.hours}</dd></div>
              <div className={row}><dt>Location</dt><dd>Vadodara, Gujarat, India. Meetings by appointment.</dd></div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
