import { ArrowUpRight } from "lucide-react";
import { clients } from "@/lib/work";
import Scroll from "./Scroll";
import SiteFrame from "./SiteFrame";

/** Four client sites, each held on screen while its page scrolls inside the frame. */
export default function WorkShowcase() {
  return (
    <ul className="grid gap-6">
      {["Rafai Tours", "Jagetiya Metals", "Dhwani Packaging", "Rest and Relax"].map((name) => {
        const c = clients.find((x) => x.name === name)!;
        return (
          <Scroll key={name} as="li" mode="pin" className="motion-safe:h-[175vh]">
            <div className="px-3 motion-safe:sticky motion-safe:top-22 sm:px-5 lg:motion-safe:top-24">
              <article
                className="on-navy mx-auto grid h-[calc(100svh-6.5rem)] max-h-[54rem] min-h-[32rem] max-w-[96rem] grid-rows-[auto_1fr] gap-6 overflow-hidden rounded-3xl p-5 text-white sm:p-8 lg:grid-cols-[1fr_1.9fr] lg:grid-rows-1 lg:gap-12 lg:p-12"
                style={{ background: c.color }}
              >
                <div className="flex flex-col justify-center">
                  <h3 className="display text-white">{c.name}</h3>
                  <p className="mt-2 text-lg font-semibold sm:mt-3">{c.kind}</p>
                  <p className="mt-3 hidden max-w-[40ch] text-lg sm:block">{c.what}</p>
                  <a href={c.url} target="_blank" rel="noopener" className="btn mt-4 self-start bg-white text-navy hover:bg-teal lg:mt-7">
                    Open the live site<ArrowUpRight className="size-5" aria-hidden="true" /><span className="sr-only"> (new tab)</span>
                  </a>
                </div>
                <SiteFrame client={c} className="min-h-0" sizes="(min-width: 1024px) 900px, 100vw" />
              </article>
            </div>
          </Scroll>
        );
      })}
    </ul>
  );
}
