import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { DemoForm } from "../components/DemoForm";
import { faqs } from "../data/site";
import { usePageTitle } from "../lib/hooks";

function Page({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  usePageTitle(`${title} — SolveX ERP`);
  return (
    <article className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-3xl px-5 pt-32 pb-24 sm:px-8">
        <p className="text-xs font-medium tracking-[0.16em] text-[#2563EB] uppercase">{kicker}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-[-0.045em] text-[#111827] sm:text-5xl">{title}</h1>
        <div className="mt-8 grid gap-5 text-sm leading-7 text-[#334155]">{children}</div>
      </div>
    </article>
  );
}

export function About() {
  return (
    <Page title="About SolveX ERP" kicker="Company">
      <p>
        SolveX ERP is a product by Solve-X Solutions. It is an intelligent, modular enterprise resource planning platform for organizations that want finance, people, operations, and reporting in one environment.
      </p>
      <p>
        The mission is to simplify business management by connecting departments, automating operations, centralizing information, and giving teams a clearer basis for decisions. The platform is intended for startups, growing companies, and larger organizations across industries.
      </p>
      <p>
        This website is the product introduction. It is not the operational application, and it does not publish customer counts, revenue, certifications, or partnerships.
      </p>
      <p>
        <Link className="font-medium text-[#2563EB]" to="/contact">Request a demonstration</Link>
      </p>
    </Page>
  );
}

export function Privacy() {
  return (
    <Page title="Privacy Policy" kicker="Company">
      <p>
        This marketing site does not run an account system and does not send form submissions to a server.
      </p>
      <p>
        The demonstration request form stores what you type in this browser’s session storage so you can review the confirmation. Clearing the session, or using a private window, removes it. Do not submit information you would not want kept on this device.
      </p>
      <p>
        The site does not use advertising trackers. If that changes, this page will be updated before any new collection starts.
      </p>
    </Page>
  );
}

export function Terms() {
  return (
    <Page title="Terms & Conditions" kicker="Company">
      <p>
        This website presents SolveX ERP. Module descriptions, industry examples, dashboard figures, and assistant replies are product illustrations. Sample numbers belong to fictional workspaces.
      </p>
      <p>
        Pricing is indicative and is not an offer, invoice, or final commercial plan. A demonstration request saved in the browser is not a contract and is not delivered to a sales team from this preview.
      </p>
      <p>
        Industry-specific tools that are described as configurable or future extensions are not represented as finished features.
      </p>
    </Page>
  );
}

export function Help() {
  return (
    <Page title="Help Center" kicker="Resources">
      <p>
        Product documentation ships with the operational application. This page explains the public preview.
      </p>
      <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#111827]">How to use this site</h2>
      <p>Use Platform, Modules, and Industries in the navigation to move through the product story. The dashboard is interactive and labeled as sample data.</p>
      <p>The demo form keeps a request on this device only. It will say so again after you save one.</p>
      <h2 className="text-xl font-semibold tracking-[-0.03em] text-[#111827]">Common questions</h2>
      {faqs.map((item) => (
        <div key={item.q}>
          <p className="font-medium text-[#111827]">{item.q}</p>
          <p>{item.a}</p>
        </div>
      ))}
      <p>
        <Link className="font-medium text-[#2563EB]" to="/#architecture">Read the platform architecture</Link>
      </p>
    </Page>
  );
}

export function Contact() {
  return (
    <Page title="Contact" kicker="Resources">
      <p>Tell us what you want to see. This preview keeps the request in your browser and does not transmit it.</p>
      <DemoForm intent="demo" idPrefix="contact" />
    </Page>
  );
}

export function NotFound() {
  return (
    <Page title="Page not found" kicker="SolveX ERP">
      <p>That address is not part of this preview.</p>
      <p>
        <Link className="font-medium text-[#2563EB]" to="/">Back to the platform</Link>
      </p>
    </Page>
  );
}
