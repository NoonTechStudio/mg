"use client";

import Link from "next/link";
import { useState } from "react";
import { problems } from "@/lib/services";
import { whatsapp } from "@/lib/site";
import Scene from "./Scene";
import WhatsAppIcon from "./WhatsAppIcon";

export default function ProblemPicker() {
  const [picked, setPicked] = useState(0);

  return (
    <section className="section">
      <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <fieldset className="min-w-0">
          <legend className="display mb-6 lg:mb-8">Which one sounds like you?</legend>
          {problems.map((p, i) => (
            <label
              key={p.problem}
              className="group relative flex min-h-14 cursor-pointer items-center border-b border-line py-3 text-xl font-semibold leading-tight tracking-tight text-body transition-[padding,color] duration-300 hover:text-navy has-checked:pl-7 has-checked:text-navy has-focus-visible:outline-3 has-focus-visible:outline-navy sm:text-2xl lg:py-4 lg:text-[1.75rem]"
            >
              <input type="radio" name="problem" checked={picked === i} onChange={() => setPicked(i)} className="sr-only" />
              <span className="absolute left-0 size-3.5 scale-0 rounded-full bg-teal transition-transform duration-300 group-has-checked:scale-100" aria-hidden="true" />
              {p.problem}
            </label>
          ))}
        </fieldset>

        <div className="flex min-w-0 flex-col">
          <Scene key={picked} slug={problems[picked].slug} className="lg:min-h-[28rem]" />
          {/* Every answer shares one grid cell, so the height never changes. */}
          <div className="mt-6 grid" aria-live="polite">
            {problems.map((p, i) => (
              <div key={p.problem} className={`[grid-area:1/1] ${picked === i ? "" : "invisible"}`}>
                <p className="text-lg">{p.fix}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <a href={whatsapp(`Hi MeridianGrid, my problem is: ${p.problem}. `)} className="btn btn-navy"><WhatsAppIcon />Ask about this</a>
                  <Link href={`/services/${p.slug}`} className="link inline-flex min-h-11 items-center">How we do it</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
