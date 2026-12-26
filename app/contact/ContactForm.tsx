"use client";

import { useEffect, useRef, useState } from "react";
import { sendGAEvent } from "@next/third-parties/google";
import { Mail } from "lucide-react";
import { getService, services } from "@/lib/services";
import { site, whatsapp } from "@/lib/site";
import WhatsAppIcon from "../components/WhatsAppIcon";
import { sendEnquiry, type Enquiry } from "./actions";

const empty: Enquiry = { name: "", email: "", phone: "", service: "", message: "", company: "" };
const label = "mb-1.5 block font-semibold text-navy";

function asText(f: Enquiry) {
  return [
    `Hi MeridianGrid, I am ${f.name}.`,
    f.service && `I need help with: ${getService(f.service)?.name}`,
    f.message,
    `Email: ${f.email}`,
    f.phone && `Phone: ${f.phone}`,
  ].filter(Boolean).join("\n\n");
}

/**
 * With email delivery set up, "Send enquiry" emails it to us. Without it, or if sending fails,
 * the visitor sends the same text from their own WhatsApp or email app. Nothing is ever lost silently.
 */
export default function ContactForm({ canEmail, service }: { canEmail: boolean; service: string }) {
  const [form, setForm] = useState({ ...empty, service });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status === "sent" || status === "failed") result.current?.focus();
  }, [status]);

  const bind = (name: keyof Enquiry) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((f) => ({ ...f, [name]: e.target.value })),
  });

  async function onSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const via = (e.nativeEvent.submitter as HTMLButtonElement | null)?.value;
    if (via === "whatsapp" || via === "email") {
      sendGAEvent("event", "contact_click", { method: `form_${via}`, page: location.pathname });
      if (via === "whatsapp") window.open(whatsapp(asText(form)), "_blank", "noopener");
      else location.href = `mailto:${site.email}?subject=${encodeURIComponent("Website enquiry")}&body=${encodeURIComponent(asText(form))}`;
      return;
    }
    setStatus("sending");
    const ok = await sendEnquiry(form).catch(() => false);
    if (ok) sendGAEvent("event", "generate_lead", { method: "form" });
    setStatus(ok ? "sent" : "failed");
  }

  if (status === "sent") {
    return (
      <div ref={result} tabIndex={-1} role="status" className="rounded-2xl bg-mist p-8 outline-none">
        <h2 className="text-3xl">Your enquiry has been sent</h2>
        <p className="mt-3 text-lg">Thank you, {form.name}. We will reply to {form.email}. If it is urgent, message us on WhatsApp as well.</p>
        <a href={whatsapp()} className="btn btn-navy mt-6"><WhatsAppIcon />WhatsApp us</a>
      </div>
    );
  }

  const direct = !canEmail || status === "failed";

  return (
    <form onSubmit={onSubmit} className="grid gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input {...bind("name")} required maxLength={100} autoComplete="name" className="field" />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email</label>
          <input {...bind("email")} type="email" required maxLength={200} autoComplete="email" className="field" />
        </div>
        <div>
          <label htmlFor="phone" className={label}>Phone or WhatsApp <span className="font-normal text-body">(optional)</span></label>
          <input {...bind("phone")} type="tel" maxLength={40} autoComplete="tel" className="field" />
        </div>
        <div>
          <label htmlFor="service" className={label}>What is it about?</label>
          <select {...bind("service")} className="field">
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="message" className={label}>What do you need solved?</label>
        <textarea {...bind("message")} required maxLength={5000} rows={6} aria-describedby="message-hint" className="field" />
        <p id="message-hint" className="mt-1.5 text-base">A few sentences is plenty. Include your website address if you have one.</p>
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Leave this empty</label>
        <input {...bind("company")} tabIndex={-1} autoComplete="off" />
      </div>

      {status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-xl border-2 border-navy p-4 font-medium text-navy outline-none">
          We could not send that from here, and your message has not reached us yet. Everything you
          typed is still here. Please send it with one of the buttons below.
        </div>
      )}

      {direct ? (
        <div>
          <div className="flex flex-wrap gap-3">
            <button type="submit" value="whatsapp" className="btn btn-navy"><WhatsAppIcon />Send on WhatsApp</button>
            <button type="submit" value="email" className="btn btn-line"><Mail className="size-5" aria-hidden="true" />Send by email</button>
          </div>
          <p className="mt-3 text-base">Your app opens with the message already written. Press send there and it reaches us.</p>
        </div>
      ) : (
        <button type="submit" disabled={status === "sending"} className="btn btn-navy justify-self-start disabled:opacity-70">
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      )}
    </form>
  );
}
