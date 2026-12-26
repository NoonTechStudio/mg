import { pageMeta, site } from "@/lib/site";
import PageHero from "../components/PageHero";

export const metadata = pageMeta(
  "Privacy Policy",
  "How MeridianGrid collects, uses and protects information from visitors and clients, and the choices you have.",
  "/privacy",
);

const mail = <a href={`mailto:${site.email}`} className="link">{site.email}</a>;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        title="Privacy policy"
        intro="What we collect through meridiangrid.in, why, and what you can ask us to do about it. Last updated December 2026."
        crumbs={[{ name: "Privacy policy", href: "/privacy" }]}
      />
      <div className="wrap section [&_h2]:mt-10 [&_h2]:text-2xl [&_p]:mt-3 [&_p]:max-w-[68ch] [&_ul]:mt-3 [&_ul]:max-w-[68ch] [&_ul]:list-disc [&_ul]:pl-6 [&>h2:first-child]:mt-0">
        <h2>Information we collect</h2>
        <ul>
          <li>Details you send through our contact form: name, email, phone and what you need.</li>
          <li>Messages you send us by email, phone or WhatsApp.</li>
          <li>Analytics data such as pages visited, contact buttons used, device type and approximate location.</li>
        </ul>
        <h2>How we use it</h2>
        <p>To answer enquiries, prepare quotes, deliver agreed work and improve this website. We do not sell your personal information.</p>
        <h2>Analytics and cookies</h2>
        <p>
          We use Google Analytics, which sets cookies to measure how the site is used. You can block it in
          your browser&apos;s cookie settings or with the{" "}
          <a href="https://tools.google.com/dlpage/gaoptout" className="link">Google Analytics opt-out add-on</a>.
        </p>
        <h2>Who we share it with</h2>
        <p>Only the providers we need to run the website and deliver our services, such as hosting, email delivery and analytics, and only as far as necessary.</p>
        <h2>Your rights</h2>
        <p>You can ask to see, correct or delete your personal information at any time by writing to {mail}.</p>
        <h2>Contact</h2>
        <p>Questions about this policy can be sent to {mail}.</p>
      </div>
    </>
  );
}
