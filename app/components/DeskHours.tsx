import { deskHoursAbroad } from "@/lib/overlap";

const pct = (min: number) => `${(min / 1440) * 100}%`;

/** Our working day drawn on the visitor's clock. Pages using this revalidate daily for clock changes. */
export default function DeskHours() {
  return (
    <figure>
      <figcaption className="mb-6 flex flex-wrap gap-x-6 gap-y-2 text-base">
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm bg-teal" />Our desk is open</span>
        <span className="flex items-center gap-2"><span className="size-4 rounded-sm border-2 border-navy" />Your 9 to 5</span>
      </figcaption>
      <ul className="grid gap-5">
        {deskHoursAbroad().map((z) => (
          <li key={z.city}>
            <div className="mb-1.5 flex items-baseline justify-between gap-4">
              <span className="font-semibold text-navy">{z.city}</span>
              <span className="text-base tabular-nums">{z.from} to {z.to}</span>
            </div>
            <div className="relative h-7 rounded-md bg-[#dbe5ee]" aria-hidden="true">
              {z.bars.map(([a, b]) => (
                <span key={a} className="absolute inset-y-0 rounded-md bg-teal" style={{ left: pct(a), width: pct(b - a) }} />
              ))}
              <span className="absolute inset-y-0 rounded-md border-2 border-navy" style={{ left: pct(540), width: pct(480) }} />
            </div>
            <span className="sr-only">
              {z.sharedHours > 0 ? `${z.sharedHours} hours shared with a 9 to 5 day.` : "No shared hours with a 9 to 5 day."}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
