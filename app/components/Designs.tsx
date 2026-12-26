import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { designs } from "@/lib/work";
import { whatsapp } from "@/lib/site";
import Scroll from "./Scroll";
import WhatsAppIcon from "./WhatsAppIcon";

/** Complete websites by trade, shown as phones whose pages move as the visitor scrolls. */
export default function Designs() {
  return (
    <section className="on-navy section overflow-clip bg-navy text-white/85">
      <div className="wrap grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end lg:gap-16">
        <h2 className="display max-w-[15ch] !text-white">Run a hotel or travel business? Start here</h2>
        <div>
          <p className="max-w-[48ch] text-lg">
            Complete websites we designed around how each trade sells. Open one and look around. Yours
            would carry your own name, photos and prices.
          </p>
          <a href={whatsapp("Hi MeridianGrid, I saw your hotel and travel websites and want one for my business: ")} className="btn btn-teal mt-6">
            <WhatsAppIcon />Ask for one like these
          </a>
        </div>
      </div>
      <Scroll className="mt-12 lg:mt-16">
        <ul className="relative mx-auto flex max-w-[78rem] snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,2.5rem)] gap-5 overflow-x-auto px-[clamp(1.25rem,4vw,2.5rem)] py-2 [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible">
          {designs.map((d) => (
            <li key={d.name} className="w-[68vw] max-w-72 shrink-0 snap-start lg:w-auto lg:max-w-none lg:even:translate-y-10">
              <a href={d.url} target="_blank" rel="noopener nofollow" className="group block">
                <div className="overflow-hidden rounded-[2.25rem] border-[7px] border-navy-soft bg-white transition-colors duration-300 group-hover:border-teal">
                  <div className="site-frame relative aspect-[9/18] overflow-hidden rounded-[1.7rem]">
                    <Image src={d.image} width={640} height={4118} sizes="290px" alt={`${d.name}: website design on a phone`} className="site-page w-full" />
                  </div>
                </div>
                <h3 className="mt-5 flex items-center justify-between text-xl !text-white underline-offset-4 group-hover:underline">
                  {d.name}
                  <ArrowUpRight className="size-5 text-teal" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </h3>
                <p className="mt-1">{d.what}</p>
              </a>
            </li>
          ))}
        </ul>
      </Scroll>
      <div className="hidden h-10 lg:block" />
    </section>
  );
}
