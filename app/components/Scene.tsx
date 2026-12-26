import { Check, MapPin, Search } from "lucide-react";
import { getService } from "@/lib/services";

/** `d` is when the piece arrives, in seconds. Scenes play once and rest on their finished state. */
const at = (d: number) => ({ animationDelay: `${d}s` });

function Bubble({ me, d, children }: { me?: boolean; d: number; children: React.ReactNode }) {
  return (
    <p className={`pop max-w-[82%] rounded-2xl px-4 py-2.5 text-navy ${me ? "justify-self-end rounded-br-sm bg-teal" : "rounded-bl-sm bg-white"}`} style={at(d)}>
      {children}
    </p>
  );
}

function Tick({ d, children }: { d: number; children: React.ReactNode }) {
  return (
    <span className="pop flex items-center gap-1.5 rounded-full bg-teal px-3 py-1.5 text-sm font-bold text-navy" style={at(d)}>
      <Check className="size-4" strokeWidth={3} />{children}
    </span>
  );
}

const sheet = [
  ["Item", "Qty", "By"],
  ["Box A", "140", "Raju"],
  ["Box B", "60", "Asha"],
  ["Box C", "12", "Raju"],
  ["Tape", "85", "Imran"],
  ["Foam", "40", "Asha"],
  ["Labels", "300", "Imran"],
];

const scenes: Record<string, () => React.ReactNode> = {
  "web-design": () => (
    <div className="relative">
      <div className="overflow-hidden rounded-xl bg-white">
        <div className="flex gap-1.5 bg-[#d6e0ea] p-3">{[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-navy/40" />)}</div>
        <div className="grid grid-cols-[1.1fr_1fr] gap-5 p-5">
          <div className="grid content-center gap-2.5">
            <span className="grow-x h-5 rounded bg-navy" style={at(0.3)} />
            <span className="grow-x h-5 w-3/4 rounded bg-navy" style={at(0.45)} />
            <span className="grow-x mt-1 h-2.5 rounded bg-line" style={at(0.6)} />
            <span className="grow-x h-2.5 w-5/6 rounded bg-line" style={at(0.7)} />
            <span className="pop mt-2 w-fit rounded-lg bg-teal px-4 py-2 text-sm font-bold text-navy" style={at(1)}>Get a quote</span>
          </div>
          <span className="wipe aspect-[5/6] rounded-lg bg-[linear-gradient(160deg,#06bfa3_0_45%,#16336b_45%_100%)]" style={at(0.5)} />
          {[0, 1].map((i) => <span key={i} className="pop h-12 rounded-lg bg-mist" style={at(1.2 + i * 0.12)} />)}
        </div>
      </div>
      <p className="pop absolute -bottom-5 right-4 flex items-center gap-2 rounded-xl bg-teal px-4 py-3 font-bold text-navy" style={at(2.1)}>
        <span className="size-2.5 rounded-full bg-navy" />New enquiry from your website
      </p>
    </div>
  ),
  seo: () => (
    <div className="grid gap-3">
      <p className="flex items-center gap-3 rounded-full bg-white px-5 py-3.5 text-navy">
        <Search className="size-5 shrink-0" /><span className="type overflow-hidden whitespace-nowrap font-medium">box supplier near me</span>
      </p>
      <div className="pop flex items-start gap-3 rounded-xl bg-teal p-4 text-navy" style={at(2)}>
        <MapPin className="mt-0.5 size-6 shrink-0" />
        <span><b className="block text-lg">Your business</b>Open now, call or get directions</span>
      </div>
      {[1.5, 1.65].map((d) => (
        <div key={d} className="pop grid gap-2 rounded-xl bg-white/15 p-4" style={at(d)}>
          <span className="h-3 w-2/5 rounded bg-white/50" /><span className="h-2 w-4/5 rounded bg-white/25" />
        </div>
      ))}
    </div>
  ),
  "software-development": () => (
    <div className="grid grid-cols-[3.25rem_1fr] overflow-hidden rounded-xl bg-white">
      <div className="grid content-start justify-items-center gap-4 bg-[#d6e0ea] py-5">
        {[0, 1, 2, 3].map((i) => <span key={i} className={`pop size-6 rounded-md ${i ? "bg-navy/25" : "bg-teal"}`} style={at(0.2 + i * 0.1)} />)}
      </div>
      <div className="grid gap-4 p-5">
        <div className="flex h-32 items-end gap-2 border-b border-line">
          {[38, 55, 47, 70, 62, 84, 96].map((h, i) => (
            <span key={i} className={`grow-y grow rounded-t ${i === 6 ? "bg-teal" : "bg-navy"}`} style={{ height: `${h}%`, ...at(0.5 + i * 0.09) }} />
          ))}
        </div>
        {["Purchase approved", "Bill created", "Stock updated"].map((t, i) => (
          <p key={t} className="pop flex items-center justify-between font-medium text-navy" style={at(1.4 + i * 0.35)}>
            {t}<Check className="size-5 text-teal-deep" strokeWidth={3} />
          </p>
        ))}
      </div>
    </div>
  ),
  appsheet: () => (
    <div className="grid grid-cols-[1.15fr_1fr] items-center gap-5">
      <div className="grid grid-cols-2 gap-px sm:grid-cols-3 overflow-hidden rounded-lg bg-line">
        {sheet.flat().map((cell, i) => (
          <span key={i} className={`truncate px-1.5 py-1.5 text-sm ${i % 3 === 2 ? "hidden sm:block" : ""} ${i < 3 ? "bg-[#1d6f42] font-bold text-white" : "lit bg-white text-navy"}`} style={at(0.3 + Math.floor(i / 3) * 0.16)}>{cell}</span>
        ))}
      </div>
      <div className="pop mx-auto grid aspect-[9/17] w-full max-w-40 content-start gap-2 rounded-3xl border-[6px] border-[#dbe5ee] bg-white p-3 text-sm text-navy" style={at(1.3)}>
        <b className="text-base">Stock</b>
        {["Box A", "Box B", "Box C", "Tape"].map((t, i) => (
          <span key={t} className="pop flex justify-between rounded-lg bg-mist px-2.5 py-2 font-medium" style={at(1.7 + i * 0.15)}>{t}<Check className="size-4 text-teal-deep" /></span>
        ))}
        <span className="pop rounded-lg bg-teal py-2 text-center font-bold" style={at(2.4)}>Add entry</span>
      </div>
    </div>
  ),
  "ai-automation": () => (
    <div className="grid gap-3">
      <Bubble d={0.2}>Do you deliver to Surat?</Bubble>
      <Bubble me d={1.2}>Yes, we do. How many boxes do you need?</Bubble>
      <Bubble d={2.1}>200, by Monday</Bubble>
      <Bubble me d={3}>Noted. Our team will confirm the price today.</Bubble>
      <div className="flex flex-wrap gap-2 pt-2"><Tick d={3.7}>Lead saved</Tick><Tick d={4}>Reminder set</Tick></div>
    </div>
  ),
  "google-workspace": () => (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2"><Tick d={0.3}>SPF</Tick><Tick d={0.6}>DKIM</Tick><Tick d={0.9}>DMARC</Tick></div>
      <div className="overflow-hidden rounded-xl bg-white">
        <p className="bg-[#d6e0ea] px-4 py-3 font-bold text-navy">Customer&apos;s inbox</p>
        {[["Your quotation", "you@yourcompany.com"], ["Invoice for March", "accounts@yourcompany.com"], ["Order confirmed", "sales@yourcompany.com"]].map(([a, b], i) => (
          <div key={a} className="slide border-t border-line px-4 py-3 text-body" style={at(1.4 + i * 0.35)}>
            <b className="block text-navy">{a}</b>{b}
          </div>
        ))}
      </div>
    </div>
  ),
  cloud: () => (
    <div className="grid gap-4 rounded-xl bg-white p-5">
      <p className="flex items-center justify-between font-bold text-navy">Visitors<span className="flex items-center gap-2 text-teal-deep"><span className="size-2.5 rounded-full bg-teal" />Online</span></p>
      <svg viewBox="0 0 300 110" fill="none" className="w-full">
        <path d="M0 108H300" stroke="#ccd8e4" strokeWidth="2" />
        <path className="draw" pathLength="1" d="M0 96C40 94 60 88 90 84S140 74 165 60 205 14 235 12 280 30 300 26" stroke="#06bfa3" strokeWidth="5" strokeLinecap="round" />
      </svg>
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((i) => <span key={i} className={`pop h-14 rounded-lg ${i > 1 ? "bg-teal" : "bg-navy"}`} style={at(0.3 + i * 0.5)} />)}
      </div>
      <div className="flex flex-wrap gap-2"><Tick d={2.4}>Backup tested</Tick><Tick d={2.7}>Alerts on</Tick></div>
    </div>
  ),
  "it-support": () => (
    <div className="grid gap-3">
      <Bubble d={0.2}>Our website is down!</Bubble>
      <Bubble me d={1.1}>Looking now.</Bubble>
      <ol className="ml-2 grid gap-3 border-l-2 border-white/40 py-1 pl-5 font-medium text-white">
        {["Hosting is fine", "Domain has expired", "Renewed in your name"].map((t, i) => <li key={t} className="pop" style={at(1.9 + i * 0.5)}>{t}</li>)}
      </ol>
      <Bubble me d={3.6}><b>Back online.</b> We set a renewal reminder too.</Bubble>
    </div>
  ),
};

export default function Scene({ slug, className = "" }: { slug: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={`Illustration: ${getService(slug)?.short}`}
      className={`grid min-h-[25rem] content-center rounded-3xl bg-navy p-6 text-base leading-snug sm:p-9 ${className}`}
    >
      <div className="mx-auto w-full max-w-md">{scenes[slug]()}</div>
    </div>
  );
}
