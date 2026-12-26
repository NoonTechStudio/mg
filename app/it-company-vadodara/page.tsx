import Link from "next/link";
import { services } from "@/lib/services";
import { clients } from "@/lib/work";
import { pageMeta, site, whatsapp } from "@/lib/site";
import ContactBand from "../components/ContactBand";
import Faqs from "../components/Faqs";
import PageHero from "../components/PageHero";
import Scene from "../components/Scene";
import WhatsAppIcon from "../components/WhatsAppIcon";
import WorkCard from "../components/WorkCard";

export const metadata = pageMeta(
  "IT Company in Vadodara for Local Businesses",
  "Website design, software, Google Workspace and IT support for factories, shops, clinics and offices in Vadodara (Baroda). GST invoices, local contact, WhatsApp.",
  "/it-company-vadodara",
);

const sectors = [
  { name: "Factories and suppliers", text: "Product catalogue websites, quote requests, stock and dispatch apps. Most of the client sites on this page are for manufacturers and industrial suppliers." },
  { name: "Shops and showrooms", text: "Online stores, WhatsApp ordering, billing and stock in one place." },
  { name: "Clinics and salons", text: "Appointment booking with reminders, and customer records that are easy to find." },
  { name: "Builders and property", text: "Project websites, lead tracking and site-visit apps for the sales team." },
  { name: "Restaurants, stays and events", text: "Menus, rates, galleries and booking enquiries that reach your phone." },
  { name: "Offices and professionals", text: "Business email, shared files, backups and someone to call when they stop working." },
];

const faqs = [
  { q: "Can we meet in person?", a: "Yes. Send a message first and we will agree a time and place in Vadodara." },
  { q: "Which areas do you cover?", a: "All of Vadodara for meetings. Because the work itself is done online, businesses in Ahmedabad, Surat, Anand, Bharuch and the rest of Gujarat get the same service." },
  { q: "Do you give GST invoices?", a: `Yes. Our GSTIN is ${site.gstin}.` },
  { q: "Can you help us show up on Google Maps?", a: "Yes. We set up or tidy your Google Business Profile as part of our SEO work." },
];

export default function VadodaraPage() {
  return (
    <>
      <PageHero
        title="An IT company in Vadodara that picks up the phone"
        intro="We help Baroda businesses get online, get organised and get out of IT trouble. You deal with a local person who knows your setup, not a ticket number."
        art={<Scene slug="it-support" />}
        crumbs={[{ name: "IT company in Vadodara", href: "/it-company-vadodara" }]}
      >
        <a href={whatsapp("Hi MeridianGrid, I have a business in Vadodara and need help with: ")} className="btn btn-navy"><WhatsAppIcon />Message us</a>
        <a href={site.phoneHref} className="btn btn-line">Call {site.phone}</a>
      </PageHero>
      <section className="section">
        <div className="wrap">
          <h2>What local businesses ask us for</h2>
          <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((s) => (
              <div key={s.name}>
                <dt className="text-lg font-bold text-navy">{s.name}</dt>
                <dd className="mt-1.5">{s.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section bg-mist">
        <div className="wrap">
          <h2>Gujarat businesses we have built for</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {["Jagetiya Metals", "Dhwani Packaging", "Rest and Relax"].map((n) => (
              <WorkCard key={n} client={clients.find((c) => c.name === n)!} />
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2>Services in Vadodara</h2>
            <ul className="mt-6">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="link inline-block py-1.5 text-lg">{s.name}</Link></li>
              ))}
            </ul>
          </div>
          <Faqs items={faqs} />
        </div>
      </section>
      <ContactBand message="Hi MeridianGrid, I have a business in Vadodara and need help with: " />
    </>
  );
}
