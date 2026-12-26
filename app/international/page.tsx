import { pageMeta, site, whatsapp } from "@/lib/site";
import Link from "next/link";
import ContactBand from "../components/ContactBand";
import DeskHours from "../components/DeskHours";
import Faqs from "../components/Faqs";
import Globe from "../components/Globe";
import PageHero from "../components/PageHero";
import Steps from "../components/Steps";
import WhatsAppIcon from "../components/WhatsAppIcon";

export const metadata = pageMeta(
  "Outsource Web & Software Development to India",
  "Hire a developer in India for websites, software, AI automation and support. Written scope, staged payments, code you own, and working hours shown on your clock.",
  "/international",
);

export const revalidate = 86400;

const worries = [
  { name: "Will I understand what is going on?", text: "You deal in English with the person building your project. Decisions are confirmed in writing, so nothing depends on a call you missed." },
  { name: "What if I pay and nothing arrives?", text: "Payment is split into an advance and agreed stages. You see each stage on a private link before you pay for the next." },
  { name: "Who owns the code?", text: "You do, in full, once the final payment clears. It is written into our terms." },
  { name: "Can we sign an NDA?", text: "Yes, before you share anything sensitive. Without one, we may show the finished public site in our portfolio." },
];

const faqs = [
  { q: "How do we have calls?", a: "By video or WhatsApp call at a time agreed in advance. If your working day barely overlaps with ours, we agree a slot early or late in the day and keep the rest in writing." },
  { q: "Which currency do you quote in?", a: "Tell us what suits you when you ask for a quote. The currency, payment method and any transfer fees are agreed in writing before work begins." },
  { q: "Can you work with our existing developers or agency?", a: "Yes. We can take a defined piece of work, follow your code standards and hand it over in your repository." },
  { q: "Which law applies to the contract?", a: "Our standard terms are under Indian law. Please read them before you approve a quote, and ask if anything is unclear." },
];

export default function InternationalPage() {
  return (
    <>
      <PageHero
        title="A developer in India you can rely on"
        intro="Websites, software and automation for businesses abroad, built in Vadodara. You get a written scope, regular progress you can see, and code that belongs to you."
        art={<Globe className="-mx-[8%] sm:mx-auto sm:max-w-xl lg:-my-[6%] lg:-mr-[14%] lg:ml-0 lg:max-w-none" />}
        crumbs={[{ name: "Outside India", href: "/international" }]}
      >
        <Link href="/contact" className="btn btn-navy">Send your project</Link>
        <a href={whatsapp("Hi MeridianGrid, I am based outside India and need help with: ")} className="btn btn-line"><WhatsAppIcon />WhatsApp us</a>
      </PageHero>
      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>When we are at our desk, on your clock</h2>
            <p className="mt-5 max-w-[50ch] text-lg">
              We work {site.hours}. From the Gulf, Europe and Asia, a good part of your working day
              overlaps with ours. From the Americas we mostly work while you sleep, so you wake up to
              progress.
            </p>
          </div>
          <DeskHours />
        </div>
      </section>
      <section className="section bg-mist">
        <div className="wrap">
          <h2>The questions people ask before hiring abroad</h2>
          <dl className="mt-10 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {worries.map((w) => (
              <div key={w.name}>
                <dt className="text-xl font-bold text-navy">{w.name}</dt>
                <dd className="mt-2">{w.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <Steps />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2>Practical details</h2>
          <Faqs items={faqs} />
        </div>
      </section>
      <ContactBand message="Hi MeridianGrid, I am based outside India and need help with: " />
    </>
  );
}
