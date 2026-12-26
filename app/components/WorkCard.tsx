import { ArrowUpRight } from "lucide-react";
import type { clients } from "@/lib/work";
import Scroll from "./Scroll";
import SiteFrame from "./SiteFrame";

export default function WorkCard({ client }: { client: (typeof clients)[number] }) {
  return (
    <Scroll>
      <a href={client.url} target="_blank" rel="noopener" className="group block">
        <div className="rounded-2xl p-4 pb-0 transition-[padding] duration-300 group-hover:pt-2" style={{ background: client.color }}>
          <SiteFrame client={client} className="aspect-[5/4] rounded-b-none" sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" />
        </div>
        <h3 className="mt-4 flex items-center gap-1.5 text-xl font-bold underline-offset-4 group-hover:underline">
          {client.name}
          <ArrowUpRight className="size-5 text-teal-deep" aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </h3>
        <p className="font-medium text-navy">{client.kind}</p>
        <p className="mt-1">{client.what}</p>
      </a>
    </Scroll>
  );
}
