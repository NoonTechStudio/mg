"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowRight, ChevronDown, Phone } from "lucide-react";
import { site, whatsapp } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

const nav = [
  { name: "Our work", href: "/work" },
  { name: "In Vadodara", href: "/it-company-vadodara" },
  { name: "Outside India", href: "/international" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

type Group = { name: string; items: { slug: string; name: string }[] };

export default function Header({ groups }: { groups: Group[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<"services" | "mobile" | null>(null);
  const close = () => setOpen(null);
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const pill = (href: string) =>
    `flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 font-semibold text-navy transition-colors hover:bg-mist xl:px-3.5 ${isCurrent(href) ? "bg-mist" : ""}`;

  return (
    <header
      className="pointer-events-none sticky top-0 z-50 h-(--header) pt-3"
      onKeyDown={(e) => e.key === "Escape" && close()}
      onBlur={(e) => {
        // Tabbing out of the header closes whatever is open.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      {open === "mobile" && (
        <div data-menu-open className="on-navy pointer-events-auto fixed inset-0 overflow-y-auto overscroll-contain bg-navy pb-10 pt-28 text-white lg:hidden">
          <nav id="mobile-menu" aria-label="Mobile" className="wrap">
            <ul>
              {[{ name: "Services", href: "/services" }, ...nav].map(({ name, href }, i) => (
                <li key={href} className="slide" style={{ animationDelay: `${i * 0.05}s` }}>
                  <Link href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={`display flex min-h-14 items-center py-2 ${isCurrent(href) ? "!text-teal" : "!text-white"}`}>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 grid border-t border-white/20 pt-5 sm:grid-cols-2">
              {groups.flatMap((g) => g.items).map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} onClick={close} className="flex min-h-11 items-center text-white/85 hover:text-white">{s.name}</Link>
                </li>
              ))}
            </ul>
            <a href={whatsapp()} className="btn btn-teal mt-8 w-full"><WhatsAppIcon />WhatsApp {site.phone}</a>
            <a href={site.phoneHref} className="btn mt-3 w-full border-2 border-white/40 text-white"><Phone className="size-5" aria-hidden="true" />Call us</a>
          </nav>
        </div>
      )}

      <div className="relative mx-auto max-w-[80rem] px-3 sm:px-5">
        <div className="pointer-events-auto flex h-16 items-center justify-between gap-3 rounded-2xl bg-white pl-4 pr-2 shadow-[0_6px_24px_-8px_rgb(7_31_77/0.28)] sm:pl-5">
          <Link href="/" onClick={close} className="shrink-0">
            <Image src="/logo.png" alt="MeridianGrid, home" width={1000} height={233} loading="eager" sizes="200px" className="h-auto w-36 min-[360px]:w-40 xl:w-48" />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <div
              onPointerEnter={(e) => e.pointerType === "mouse" && setOpen("services")}
              onPointerLeave={(e) => e.pointerType === "mouse" && close()}
            >
              <div className="flex h-16 items-center">
                <Link href="/services" onClick={close} aria-current={pathname === "/services" ? "page" : undefined} className={`${pill("/services")} rounded-r-none !pr-1`}>
                  Services
                </Link>
                <button
                  type="button"
                  aria-expanded={open === "services"}
                  aria-controls="services-menu"
                  aria-label="Show all services"
                  onClick={() => setOpen(open === "services" ? null : "services")}
                  className={`grid h-11 w-9 place-items-center rounded-r-lg text-navy transition-colors hover:bg-mist ${isCurrent("/services") ? "bg-mist" : ""}`}
                >
                  <ChevronDown className={`size-4 transition-transform duration-200 ${open === "services" ? "rotate-180" : ""}`} />
                </button>
              </div>
              {/* The padding keeps the pointer inside while it crosses the gap. */}
              <div id="services-menu" hidden={open !== "services"} className="absolute inset-x-5 top-full pt-2">
                <div className="menu-panel grid grid-cols-[1fr_1fr_1fr_1.05fr] gap-6 rounded-2xl bg-white p-6 shadow-[0_24px_60px_-20px_rgb(7_31_77/0.45)]">
                  {groups.map((g) => (
                    <div key={g.name}>
                      <p className="px-3 pb-2 text-base text-body">{g.name}</p>
                      <ul>
                        {g.items.map((s) => (
                          <li key={s.slug}>
                            <Link href={`/services/${s.slug}`} onClick={close} aria-current={isCurrent(`/services/${s.slug}`) ? "page" : undefined} className="flex min-h-11 items-center rounded-lg px-3 py-2 font-semibold leading-tight text-navy transition-colors hover:bg-mist aria-[current]:bg-mist">
                              {s.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                  <a href={whatsapp()} onClick={close} className="group on-navy flex flex-col justify-between gap-5 rounded-xl bg-navy p-5 text-white">
                    <span className="text-xl font-bold leading-tight">Not sure which one you need?</span>
                    <span className="flex items-center justify-between gap-2 font-semibold text-teal">
                      Describe the problem<ArrowRight className="size-5 transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
            {nav.map(({ name, href }) => (
              <Link key={href} href={href} onClick={close} aria-current={pathname === href ? "page" : undefined} className={pill(href)}>{name}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            {/* Very narrow phones have no room for it here; the menu and footer have it too. */}
            <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="hidden size-12 place-items-center rounded-lg text-navy transition-colors hover:bg-mist min-[375px]:grid">
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <a href={whatsapp()} className="btn btn-navy min-h-12 whitespace-nowrap px-3.5 text-base sm:max-lg:px-5 xl:px-5">
              <WhatsAppIcon />
              <span className="sr-only sm:max-lg:not-sr-only xl:not-sr-only">WhatsApp us</span>
            </a>
            <button
              type="button"
              aria-expanded={open === "mobile"}
              aria-controls="mobile-menu"
              aria-label={open === "mobile" ? "Close menu" : "Open menu"}
              onClick={() => setOpen(open === "mobile" ? null : "mobile")}
              className="grid size-12 place-items-center lg:hidden"
            >
              <span className="relative block h-3 w-6" aria-hidden="true">
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-navy transition-transform duration-300 ${open === "mobile" ? "top-[5px] rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-navy transition-transform duration-300 ${open === "mobile" ? "top-[5px] -rotate-45" : "top-2.5"}`} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
