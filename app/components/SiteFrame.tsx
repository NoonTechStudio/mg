import Image from "next/image";
import type { clients } from "@/lib/work";

/** A browser window that scrolls through the client's real page using --p from <Scroll>. */
export default function SiteFrame({ client, className = "", sizes }: { client: (typeof clients)[number]; className?: string; sizes: string }) {
  return (
    <div className={`flex flex-col overflow-hidden rounded-xl bg-white ${className}`}>
      <div className="flex shrink-0 items-center gap-1.5 bg-[#dbe5ee] px-4 py-2.5" aria-hidden="true">
        {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-navy/35" />)}
        <span className="ml-3 truncate rounded bg-white px-3 text-sm text-body">{client.url.replace("https://", "").replace("www.", "")}</span>
      </div>
      <div className="site-frame relative min-h-0 grow overflow-hidden">
        <Image src={client.full.src} width={1120} height={client.full.height} sizes={sizes} alt={`The ${client.name} website`} className="site-page w-full" />
      </div>
    </div>
  );
}
