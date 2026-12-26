import { Check } from "lucide-react";
import Scroll from "./Scroll";

/** Each card starts scattered (x, y in viewport units, m is y on phones, r in degrees) and lands in the grid. */
const cards = [
  {
    x: -13, y: -13, m: 3, r: -13, s: 0.12, title: "Orders", status: "Dispatched",
    mess: <div className="h-full rounded-xl rounded-tl-none bg-[#d9fdd3] p-4 text-navy"><b>Sir where is my order??</b><br />Sent 3 msgs already<br />Pls reply 🙏</div>,
    neat: <Rows rows={[["Order 1042", "On the way"], ["Order 1043", "Packed"], ["Order 1044", "Delivered"]]} />,
  },
  {
    x: 2, y: -14, m: 1, r: 7, s: 0.2, title: "Stock", status: "Live",
    mess: (
      <div className="h-full overflow-hidden rounded-sm border border-[#9ab] bg-white text-navy">
        <div className="bg-[#1d6f42] px-3 py-1.5 font-semibold text-white">stock_FINAL_v7 (2).xlsx</div>
        <div className="grid grid-cols-3 [&>*]:border-b [&>*]:border-r [&>*]:border-[#cdd6df] [&>*]:px-2 [&>*]:py-1">
          <span>Box A</span><span>140</span><span>?</span><span>Box B</span><span className="bg-[#ffd6d6]">#REF!</span><span>60</span><span>Box C</span><span>12</span><span>ask Raju</span>
        </div>
      </div>
    ),
    neat: (
      <div className="flex h-full items-end gap-2">
        {[82, 46, 64, 22, 90, 58].map((h, i) => (
          <span key={i} className={`grow rounded-t ${h < 30 ? "bg-navy" : "bg-teal"}`} style={{ height: `${h}%` }} />
        ))}
      </div>
    ),
  },
  {
    x: 17, y: -8, m: 3, r: 15, s: 0.14, title: "Follow-ups", status: "Reminders on",
    mess: <div className="h-full bg-[#ffe873] p-4 text-lg font-bold leading-snug text-navy">CALL MEHTA JI !!!<br />(before Friday)<br />number??</div>,
    neat: <Rows rows={[["Mehta Traders", "10:00"], ["New enquiry", "11:30"], ["Quote sent", "Friday"]]} />,
  },
  {
    x: -17, y: 15, m: -2, r: 10, s: 0.24, title: "Email", status: "Delivered",
    mess: <div className="h-full rounded-sm bg-white p-4 text-navy"><b className="text-[#b3261e]">Delivery failed</b><br />Your message to buyer@… was rejected as spam.</div>,
    neat: <Rows rows={[["Quotation", "Opened"], ["Invoice", "Delivered"], ["Price list", "Replied"]]} />,
  },
  {
    x: -2, y: 17, m: 4, r: -7, s: 0.16, title: "Invoices", status: "Up to date",
    mess: (
      <div className="h-full bg-[#f6f1e4] p-4 text-navy">
        <b>BILL No. ____</b>
        <div className="mt-1 border-t border-dashed border-navy/50 pt-1">Total ₹ 14,5<s>00</s> 80<br />Paid? <span className="font-bold">half</span></div>
      </div>
    ),
    neat: <Rows rows={[["INV 208", "Paid"], ["INV 209", "Paid"], ["INV 210", "Due Monday"]]} />,
  },
  {
    x: 14, y: 12, m: 2, r: -15, s: 0.22, title: "Website", status: "Online",
    mess: <div className="grid h-full place-content-center rounded-lg bg-[#dfe5ec] p-4 text-center text-navy"><b className="text-3xl">404</b>This site can&apos;t be reached</div>,
    neat: <Rows rows={[["New enquiry", "Just now"], ["New enquiry", "09:12"], ["Call request", "Yesterday"]]} />,
  },
];

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <ul className="grid h-full content-around">
      {rows.map(([a, b], i) => (
        <li key={i} className="flex justify-between gap-2 border-t border-line pt-1.5">
          <span className="truncate font-medium text-navy">{a}</span>
          <span className="hidden shrink-0 sm:inline">{b}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ChaosToGrid() {
  return (
    <Scroll mode="pin" as="section" className="on-navy bg-navy motion-safe:h-[300vh]">
      <div className="chaos flex min-h-svh flex-col justify-center overflow-clip pb-6 pt-22 motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="wrap">
          <div className="grid text-center [&>*]:[grid-area:1/1]">
            <h2 className="chaos-before display mx-auto !text-white">Does your business run like this?</h2>
            <p className="chaos-after display mx-auto !text-white">It could run like this</p>
          </div>
          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-2 gap-3 sm:gap-4 md:mt-10 md:grid-cols-3" aria-hidden="true">
            {cards.map((c) => (
              <div
                key={c.title}
                className="chaos-card relative h-[clamp(7.75rem,16svh,12.5rem)] md:h-[clamp(8.5rem,22svh,12.5rem)] text-sm leading-snug sm:text-base sm:leading-snug"
                style={{ "--x": c.x, "--y": c.y, "--m": c.m, "--r": c.r, "--s": c.s } as React.CSSProperties}
              >
                <div className="chaos-neat absolute inset-0 flex flex-col rounded-xl bg-white p-3 sm:p-4">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <b className="text-navy">{c.title}</b>
                    <span className="flex items-center gap-1 text-sm font-semibold text-teal-deep">
                      <Check className="size-4" /><span className="hidden sm:inline">{c.status}</span>
                    </span>
                  </div>
                  <div className="min-h-0 grow">{c.neat}</div>
                </div>
                <div className="chaos-mess absolute inset-0">{c.mess}</div>
              </div>
            ))}
          </div>
          <p className="chaos-note mt-6 text-center text-white/80">
            Same orders, same people, one place to see it all. The figures here are examples.
          </p>
        </div>
      </div>
    </Scroll>
  );
}
