"use server";

import { getService } from "@/lib/services";
import { site } from "@/lib/site";

export type Enquiry = { name: string; email: string; phone: string; service: string; message: string; company: string };

/**
 * Emails an enquiry through Resend. Returns true only when the email was accepted,
 * so the form can offer WhatsApp and email instead of claiming success.
 */
export async function sendEnquiry(input: Enquiry): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const e = {
    name: clean(input?.name, 100).replace(/[\r\n]+/g, " "),
    email: clean(input?.email, 200),
    phone: clean(input?.phone, 40),
    message: clean(input?.message, 5000),
    service: getService(clean(input?.service, 50))?.name ?? "Not sure",
  };

  // Hidden field that only bots fill in. Look successful, send nothing.
  if (clean(input?.company, 200)) return true;
  if (!key || !e.name || !e.message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(e.email)) return false;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.ENQUIRY_FROM ?? `MeridianGrid website <website@meridiangrid.in>`,
        to: [process.env.ENQUIRY_TO ?? site.email],
        reply_to: e.email,
        subject: `Website enquiry: ${e.service} (${e.name})`,
        text: `Name: ${e.name}\nEmail: ${e.email}\nPhone: ${e.phone || "-"}\nService: ${e.service}\n\n${e.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error("Enquiry email rejected", res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error("Enquiry email failed", err);
    return false;
  }
}
