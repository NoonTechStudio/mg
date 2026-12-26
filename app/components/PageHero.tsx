import Link from "next/link";
import { site } from "@/lib/site";
import JsonLd from "./JsonLd";

type Crumb = { name: string; href: string };

/** Teal page opening with visible breadcrumbs and the matching structured data. */
export default function PageHero({
  title,
  intro,
  crumbs,
  art,
  children,
}: {
  title: string;
  intro: string;
  crumbs: Crumb[];
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const trail = [{ name: "Home", href: "/" }, ...crumbs];
  return (
    <section className="overflow-clip bg-teal">
      <div className={`wrap py-10 lg:py-16 ${art ? "grid items-center gap-x-14 gap-y-12 lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 text-base font-medium text-navy">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.href} className="py-2 underline underline-offset-4 hover:no-underline">{c.name}</Link>
                ) : (
                  <span aria-current="page">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="mt-6 max-w-[20ch]">{title}</h1>
        <p className="mt-6 max-w-[60ch] text-lg text-navy sm:text-xl sm:leading-normal">{intro}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {art}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: new URL(c.href, site.url).toString(),
          })),
        }}
      />
    </section>
  );
}
