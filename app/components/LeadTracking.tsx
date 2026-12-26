"use client";

import { useEffect } from "react";
import { sendGAEvent } from "@next/third-parties/google";

const channels: [prefix: string, method: string][] = [
  ["https://wa.me/", "whatsapp"],
  ["mailto:", "email"],
  ["tel:", "phone"],
];

/** Counts every WhatsApp, email and phone tap in Google Analytics as `contact_click`. */
export default function LeadTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const href = (e.target as Element | null)?.closest?.("a")?.getAttribute("href");
      const channel = href && channels.find(([prefix]) => href.startsWith(prefix));
      if (channel) sendGAEvent("event", "contact_click", { method: channel[1], page: location.pathname });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
