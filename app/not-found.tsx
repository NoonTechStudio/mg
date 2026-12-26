import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-teal">
      <div className="wrap py-24 lg:py-36">
        <h1>This page does not exist</h1>
        <p className="mt-6 max-w-[50ch] text-lg text-navy">The address may have changed or been typed incorrectly. These should get you back on track.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-navy">Go to the homepage</Link>
          <Link href="/services" className="btn btn-line">See our services</Link>
        </div>
      </div>
    </section>
  );
}
