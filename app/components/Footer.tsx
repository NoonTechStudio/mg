import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { products } from "@/lib/work";
import { site, whatsapp } from "@/lib/site";
import DeskStatus from "./DeskStatus";

const company = [
  { name: "Our work", href: "/work" },
  { name: "IT company in Vadodara", href: "/it-company-vadodara" },
  { name: "Clients outside India", href: "/international" },
  { name: "About", href: "/about" },
  { name: "Guides", href: "/guides" },
  { name: "Contact", href: "/contact" },
];

const item = "inline-flex min-h-11 items-center text-white/80 underline-offset-4 hover:text-white hover:underline lg:min-h-9";
const big = "group flex items-center justify-between gap-4 border-b border-white/20 py-5 text-[clamp(1.25rem,0.8rem+1.9vw,2.25rem)] font-bold leading-tight tracking-tight text-white transition-colors hover:border-teal hover:text-teal";

export default function Footer() {
  return (
    <footer className="on-navy overflow-clip bg-navy text-white/80">
      <div className="wrap pt-16 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.9fr_1fr] lg:gap-24">
          <address className="not-italic">
            <a href={whatsapp()} className={`${big} border-t`}>
              <span><span className="sr-only">WhatsApp </span>{site.phone}</span>
              <span className="flex items-center gap-2 text-base font-semibold tracking-normal text-teal"><span className="hidden sm:inline" aria-hidden="true">WhatsApp</span><ArrowUpRight className="size-6 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </a>
            <a href={site.phoneHref} className={big}>
              <span>Call us</span>
              <span className="flex items-center gap-2 text-base font-semibold tracking-normal text-teal"><span className="hidden sm:inline" aria-hidden="true">Phone</span><ArrowUpRight className="size-6 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </a>
            <a href={`mailto:${site.email}`} className={big}>
              <span className="min-w-0 break-words">{site.email}</span>
              <span className="flex items-center gap-2 text-base font-semibold tracking-normal text-teal"><span className="hidden sm:inline" aria-hidden="true">Email</span><ArrowUpRight className="size-6 transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" aria-hidden="true" /></span>
            </a>
          </address>
          <DeskStatus />
        </div>

        <div className="mt-16 grid gap-x-10 gap-y-10 grid-cols-2 lg:mt-20 lg:grid-cols-[1fr_2.3fr_1.1fr_0.7fr]">
          <div className="max-lg:col-span-2">
            <Image src="/logo-white.png" alt="MeridianGrid" width={1000} height={233} sizes="220px" className="h-auto w-52" />
            <p className="mt-4">Vadodara, Gujarat, India</p>
          </div>
          <nav aria-label="Services" className="max-lg:col-span-2">
            <h2 className="mb-2 text-lg tracking-normal text-white">Services</h2>
            <ul className="grid gap-x-8 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-4">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className={item}>{s.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2 className="mb-2 text-lg tracking-normal text-white">Company</h2>
            <ul>
              {company.map((c) => (
                <li key={c.href}><Link href={c.href} className={item}>{c.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Our products">
            <h2 className="mb-2 text-lg tracking-normal text-white">Our products</h2>
            <ul>
              {products.map((p) => (
                <li key={p.url}><a href={p.url} className={item}>{p.name}</a></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-x-8 text-base">
          <span className="py-1.5">© {new Date().getFullYear()} MeridianGrid</span>
          <span className="py-1.5">GSTIN {site.gstin}</span>
          <span className="py-1.5">Udyam {site.udyam}</span>
          <Link href="/privacy" className={item}>Privacy policy</Link>
          <a href={site.terms} className={item}>Terms and conditions (PDF)</a>
        </div>
      </div>
      <p className="wordmark" aria-hidden="true">MeridianGrid</p>
    </footer>
  );
}
