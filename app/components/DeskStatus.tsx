"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";

const subscribe = (update: () => void) => {
  const timer = setInterval(update, 15_000);
  return () => clearInterval(timer);
};
const minute = () => Math.floor(Date.now() / 60_000);

/** Vadodara time and whether it falls inside desk hours. The server renders the hours only. */
export default function DeskStatus() {
  const now = useSyncExternalStore(subscribe, minute, () => 0);
  // Shift to IST (UTC+5:30, no daylight saving) and read it as UTC.
  const ist = new Date((now + 330) * 60_000);
  const open = ist.getUTCDay() !== 0 && ist.getUTCHours() >= 9 && ist.getUTCHours() < 19;

  return (
    <div>
      <p className="display !text-white tabular-nums" suppressHydrationWarning>{now ? ist.toISOString().slice(11, 16) : "--:--"}</p>
      <p className="mt-2 flex items-center gap-2 font-semibold text-white">
        {now > 0 && <span className={`size-2.5 rounded-full ${open ? "bg-teal" : "border-2 border-white/70"}`} aria-hidden="true" />}
        {now ? `in Vadodara, desk ${open ? "open" : "closed"}` : "Desk hours"}
      </p>
      <p className="mt-1">{site.hours}</p>
    </div>
  );
}
