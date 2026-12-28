import Image from "next/image";
import { clients, products } from "@/lib/work";
import { pageMeta } from "@/lib/site";
import ContactBand from "../components/ContactBand";
import Designs from "../components/Designs";
import PageHero from "../components/PageHero";
import WorkCard from "../components/WorkCard";

export const metadata = pageMeta(
  "Our Work: Client Websites and Software Products",
  "Live websites built by MeridianGrid for manufacturers, tour operators and hospitality businesses in Gujarat, plus the software products we run ourselves.",
  "/work",
);

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Real work you can click on"
        intro="Every client website and product here is live. Open one on your phone, try the menu, see how fast it loads. That tells you more than anything we could write about ourselves."
        crumbs={[{ name: "Our work", href: "/work" }]}
      />
      <section className="section">
        <div className="wrap">
          <h2>Client websites</h2>
          <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2">
            {clients.map((c) => <WorkCard key={c.name} client={c} />)}
          </div>
        </div>
      </section>
      <Designs />
      <section className="section bg-mist">
        <div className="wrap">
          <h2>Products we built and run</h2>
          <div className="mt-10 grid gap-14">
            {products.map((p) => (
              <article key={p.name} className="grid items-center gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-14">
                <Image src={p.image} alt={`Homepage of ${p.name}`} width={1280} height={800} sizes="(min-width: 1024px) 720px, 100vw" className="rounded-xl border border-line" />
                <div>
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="font-medium text-navy">{p.for}</p>
                  <p className="mt-3 text-lg">{p.what}</p>
                  <a href={p.url} target="_blank" rel="noopener" className="btn btn-line mt-5">Open {p.name}<span className="sr-only"> (new tab)</span></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand title="Want yours on this page?" text="Tell us what your business does and what you want the website or software to change." />
    </>
  );
}
