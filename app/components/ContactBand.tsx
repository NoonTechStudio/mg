import Link from "next/link";
import { whatsapp } from "@/lib/site";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ContactBand({
  title = "Tell us the problem in one message",
  text = "No forms to study and no technical words needed. Describe what is going wrong or what you want to build, and we will tell you what we would do about it.",
  message,
}: {
  title?: string;
  text?: string;
  message?: string;
}) {
  return (
    <section className="bg-teal">
      <div className="wrap grid items-center gap-8 py-20 lg:grid-cols-[1.6fr_1fr] lg:py-32">
        <div>
          <h2 className="display max-w-[14ch]">{title}</h2>
          <p className="mt-4 max-w-[58ch] text-lg text-navy">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3 lg:justify-end">
          <a href={whatsapp(message)} className="btn btn-navy"><WhatsAppIcon />Message on WhatsApp</a>
          <Link href="/contact" className="btn btn-line">Send an enquiry</Link>
        </div>
      </div>
    </section>
  );
}
