import { Plus } from "lucide-react";

export default function Faqs({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-t border-line">
      {items.map(({ q, a }) => (
        <details key={q} className="group border-b border-line">
          <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {q}
            <Plus className="size-5 shrink-0 text-teal-deep transition-transform group-open:rotate-45" aria-hidden="true" />
          </summary>
          <p className="max-w-[65ch] pb-6">{a}</p>
        </details>
      ))}
    </div>
  );
}
