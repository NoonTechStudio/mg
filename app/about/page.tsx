import Link from "next/link";
import { clients, products } from "@/lib/work";
import { pageMeta, site, whatsapp } from "@/lib/site";
import ContactBand from "../components/ContactBand";
import JsonLd from "../components/JsonLd";
import PageHero from "../components/PageHero";
import WhatsAppIcon from "../components/WhatsAppIcon";

export const metadata = pageMeta(
  "About Us: Who You Will Work With",
  `MeridianGrid is run by ${site.owner}, a software developer in Vadodara, India. Who answers your message, how we work, and the business details to check.`,
  "/about",
);

const promises = [
  { name: "One person, start to finish", text: "The person who answers your first message also plans the work, builds it and fixes it later. You never explain the same problem twice." },
  { name: "In writing before you pay", text: "You get the scope, the price and the dates first. The full terms are public, so you can read them before you contact us." },
  { name: "A straight answer", text: "If a smaller job would solve it, or you do not need us at all, we tell you." },
  { name: "Yours to keep", text: "Once the final payment is made, the code and the design belong to you." },
];

const row = "grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]";

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="The person who answers is the person who does the work"
        intro={`MeridianGrid is run by ${site.owner}, a software developer in Vadodara. No sales team, and nobody passing messages along.`}
        crumbs={[{ name: "About", href: "/about" }]}
      >
        <a href={whatsapp()} className="btn btn-navy"><WhatsAppIcon />Message us</a>
        <a href={site.phoneHref} className="btn btn-line">Call {site.phone}</a>
      </PageHero>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2>What we do all day</h2>
          <div className="max-w-[62ch] space-y-5 text-lg">
            <p>
              We solve IT problems for businesses: websites that bring enquiries, software that
              replaces registers and spreadsheets, email that arrives, and support when something stops
              working. Most of the client sites we show are for manufacturers and industrial suppliers. The
              others are for a tour company and a holiday stay.
            </p>
            <p>
              We also build and run {products.length} products of our own:{" "}
              {products.map((p, i) => (
                <span key={p.name}>
                  {i > 0 && (i === products.length - 1 ? " and " : ", ")}
                  <a href={p.url} className="link">{p.name}</a> for {p.for.toLowerCase()}
                </span>
              ))}
              . Looking after our own software teaches us what happens after launch day.
            </p>
            <p>
              You can open {clients.length} websites we built for clients on the <Link href="/work" className="link">work page</Link>.
            </p>
          </div>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="wrap">
          <h2>What you can expect</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2">
            {promises.map((p) => (
              <div key={p.name}>
                <dt className="text-xl font-bold text-navy">{p.name}</dt>
                <dd className="mt-1.5 max-w-[52ch]">{p.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2>Check who we are</h2>
            <p className="mt-4 max-w-[40ch]">Look these up before you pay anyone an advance, including us.</p>
          </div>
          <dl className="border-t border-line text-lg [&_dt]:font-semibold [&_dt]:text-navy">
            <div className={row}><dt>Run by</dt><dd>{site.owner}</dd></div>
            <div className={row}><dt>Based in</dt><dd>Vadodara, Gujarat, India</dd></div>
            <div className={row}><dt>GSTIN</dt><dd>{site.gstin}</dd></div>
            <div className={row}><dt>Udyam</dt><dd>{site.udyam}</dd></div>
            <div className={row}><dt>Phone</dt><dd><a href={site.phoneHref} className="link">{site.phone}</a></dd></div>
            <div className={row}><dt>Email</dt><dd><a href={`mailto:${site.email}`} className="link">{site.email}</a></dd></div>
            <div className={row}><dt>Hours</dt><dd>{site.hours}</dd></div>
            <div className={row}><dt>Terms</dt><dd><a href={site.terms} className="link">Terms and conditions (PDF)</a></dd></div>
          </dl>
        </div>
      </section>
      <ContactBand />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          url: `${site.url}/about`,
          mainEntity: { "@id": `${site.url}/#business` },
        }}
      />
    </>
  );
}
