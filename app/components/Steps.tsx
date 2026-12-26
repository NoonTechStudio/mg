import Scroll from "./Scroll";
import { site } from "@/lib/site";

const steps = [
  { title: "You describe the problem", text: "A WhatsApp message or a short call. It costs nothing." },
  { title: "We write the scope and quote", text: "What will be built, by when and for how much. You approve it before work starts." },
  { title: "We build in stages", text: "You pay an advance of 30 to 50 percent, then the rest as each agreed stage is done." },
  { title: "You test it", text: "You get a private link and seven working days to try it and list what needs fixing." },
  { title: "It goes live and it is yours", text: "Once the final payment is made, the code belongs to you. Bugs are fixed free for 30 days." },
];

export default function Steps() {
  return (
    <Scroll as="section" className="on-navy section bg-navy text-white/85">
      <div className="wrap">
        <h2 className="display max-w-[16ch] !text-white">How a project runs, including the money part</h2>
        <div className="mt-14 h-1 overflow-hidden rounded bg-white/20" aria-hidden="true"><div className="progress-line h-full bg-teal" /></div>
        <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span className="display !text-teal" aria-hidden="true">{i + 1}</span>
              <h3 className="mt-2 text-white">{s.title}</h3>
              <p className="mt-2">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12">
          This is a summary. The{" "}
          <a href={site.terms} className="font-semibold text-white underline underline-offset-4 hover:text-teal">
            full terms (PDF)
          </a>{" "}
          are open for you to read before you contact us.
        </p>
      </div>
    </Scroll>
  );
}
