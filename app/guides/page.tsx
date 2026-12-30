import Link from "next/link";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/site";
import ContactBand from "../components/ContactBand";
import PageHero from "../components/PageHero";

export const metadata = pageMeta(
  "IT Guides for Business Owners",
  "Short, practical guides on websites, business email and Google Maps, written for owners who would rather run the business than read about IT.",
  "/guides",
);

export default function GuidesPage() {
  return (
    <>
      <PageHero
        title="Guides you can use without hiring us"
        intro="Straight answers to IT problems that business owners run into. Follow them yourself, or send us the part you would rather not do."
        crumbs={[{ name: "Guides", href: "/guides" }]}
      />
      <section className="section">
        <ul className="wrap">
          {guides.map((g) => (
            <li key={g.slug} className="border-t border-line last:border-b">
              <Link href={`/guides/${g.slug}`} className="group grid gap-x-16 gap-y-3 py-9 lg:grid-cols-2">
                <h2 className="text-2xl underline-offset-4 group-hover:underline sm:text-3xl">{g.h1}</h2>
                <p className="max-w-[60ch] text-lg">{g.intro}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <ContactBand />
    </>
  );
}
