import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { serviceGroups } from "@/lib/services";
import { products } from "@/lib/work";
import { pageMeta, site, whatsapp } from "@/lib/site";
import ChaosToGrid from "./components/ChaosToGrid";
import ContactBand from "./components/ContactBand";
import Designs from "./components/Designs";
import DeskHours from "./components/DeskHours";
import Faqs from "./components/Faqs";
import Globe from "./components/Globe";
import ProblemPicker from "./components/ProblemPicker";
import Steps from "./components/Steps";
import WhatsAppIcon from "./components/WhatsAppIcon";
import WorkShowcase from "./components/WorkShowcase";

const title = "IT Company in Vadodara: Websites, Software, Support";

export const metadata = {
  ...pageMeta(
    title,
    "One IT partner for websites, SEO, custom software, AppSheet, AI automation, Google Workspace and support. Based in Vadodara, working across India and abroad.",
    "/",
  ),
  title: { absolute: `${title} | MeridianGrid` },
};

// Desk hours abroad shift when other countries change their clocks.
export const revalidate = 86400;

const faqs = [
  { q: "What does it cost?", a: "Every job is quoted in writing after we understand it, and asking is free. If your budget is small, say so. There is often a simpler option that solves most of the problem." },
  { q: "Do you take small jobs?", a: "Yes. A broken contact form or an email problem is a good way to find out whether you like working with us." },
  { q: "Can you work with what we already have?", a: "Usually. We would rather fix or extend a working system than replace it, and we will tell you if replacing it is cheaper." },
  { q: "Do you work with clients outside India?", a: "Yes. Everything can be done remotely in English, with written scopes, staged payments and calls arranged around your time zone." },
  { q: "What happens after the project is finished?", a: "Bugs are fixed free for 30 days after launch. After that you can call us when you need something, or take a monthly plan for updates and support." },
];

export default function HomePage() {
  return (
    <>
      <section className="overflow-clip bg-teal">
        <div className="wrap grid items-center gap-x-8 pt-12 lg:min-h-[calc(100svh-var(--header))] lg:grid-cols-[1.08fr_1fr] lg:pt-0">
          <div className="relative z-10 lg:py-12">
            <h1 className="hero-title">
              {"Whatever your IT problem is, hand it to us".split(" ").map((w, i) => (
                <Fragment key={i}>
                  <span className="rise"><span style={{ animationDelay: `${i * 0.06}s` }}>{w}</span></span>{" "}
                </Fragment>
              ))}
            </h1>
            <p className="mt-7 max-w-[50ch] text-lg text-navy sm:text-xl sm:leading-normal">
              MeridianGrid is an IT company in Vadodara, India. We build websites and software, set up
              email and cloud, and automate the work your team still does by hand, for businesses at
              home and abroad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsapp()} className="btn btn-navy"><WhatsAppIcon />Tell us your problem</a>
              <Link href="/work" className="btn btn-line">See our work</Link>
            </div>
          </div>
          <Globe className="-mx-[12%] -mb-[38%] mt-2 sm:mx-auto sm:max-w-xl lg:-mr-[17%] lg:mb-0 lg:ml-0 lg:mt-0 lg:max-w-none" />
        </div>
      </section>

      <ChaosToGrid />

      <ProblemPicker />

      <section className="pb-[clamp(4rem,8vw,7rem)]">
        <div className="wrap mb-10 flex flex-wrap items-end justify-between gap-6">
          <h2 className="display max-w-[14ch]">Sites we built that you can open right now</h2>
          <Link href="/work" className="link inline-flex min-h-11 items-center text-lg">See all our work</Link>
        </div>
        <WorkShowcase />
      </section>

      <Designs />

      <section className="section bg-mist">
        <div className="wrap">
          <h2 className="max-w-[22ch]">Everything your business needs from IT, from one place</h2>
          <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-10">
            {serviceGroups.map((g) => (
              <div key={g.name}>
                <h3 className="border-b-2 border-navy pb-3 text-xl font-bold">{g.name}</h3>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.slug} className="border-b border-line">
                      <Link href={`/services/${s.slug}`} className="group flex items-start justify-between gap-4 py-5">
                        <span>
                          <span className="block text-lg font-semibold text-navy underline-offset-4 group-hover:underline">{s.name}</span>
                          <span className="mt-1 block">{s.short}</span>
                        </span>
                        <ArrowRight className="mt-1 size-5 shrink-0 text-teal-deep transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Steps />

      <section className="section">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2>For clients nearby and clients abroad</h2>
            <h3 className="mt-8">In Vadodara and Gujarat</h3>
            <p className="mt-2 max-w-[55ch]">
              Talk in person or on WhatsApp, in the way that suits you, with GST invoices and someone
              local to call when things go wrong.
            </p>
            <Link href="/it-company-vadodara" className="link mt-3 inline-flex min-h-11 items-center">IT services in Vadodara</Link>
            <h3 className="mt-8">In the Gulf, UK, Europe, Asia or the US</h3>
            <p className="mt-2 max-w-[55ch]">
              Written scopes, staged payments and a private link to watch progress. The chart shows
              when our desk is open on your clock.
            </p>
            <Link href="/international" className="link mt-3 inline-flex min-h-11 items-center">Working with us from abroad</Link>
          </div>
          <DeskHours />
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="wrap">
          <h2 className="max-w-[24ch]">We run our own software too</h2>
          <p className="mt-4 max-w-[60ch] text-lg">
            Three products for small businesses, all live today. Running them keeps us thinking about
            sign-ups, support and upkeep, not only launch day.
          </p>
          <ul className="mt-10 grid gap-8 md:grid-cols-3">
            {products.map((p) => (
              <li key={p.name}>
                <a href={p.url} target="_blank" rel="noopener" className="group block">
                  <Image
                    src={p.image}
                    alt={`Homepage of ${p.name}`}
                    width={1280}
                    height={800}
                    sizes="(min-width: 768px) 400px, 100vw"
                    className="rounded-xl border border-line"
                  />
                  <h3 className="mt-4 text-xl font-bold underline-offset-4 group-hover:underline">{p.name}<span className="sr-only"> (opens in a new tab)</span></h3>
                  <p className="font-medium text-navy">{p.for}</p>
                  <p className="mt-1">{p.what}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-mist">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <h2>You talk to the person doing the work</h2>
            <p className="mt-5 max-w-[48ch] text-lg">
              MeridianGrid is run by {site.owner}, a software developer in Vadodara. No sales team and
              no passing messages along. The person who answers you is the person who fixes it.
            </p>
            <p className="mt-5">
              Registered business. GSTIN {site.gstin}, Udyam {site.udyam}.
            </p>
            <Link href="/about" className="link mt-3 inline-flex min-h-11 items-center">About MeridianGrid</Link>
          </div>
          <Faqs items={faqs} />
        </div>
      </section>

      <ContactBand />
    </>
  );
}
