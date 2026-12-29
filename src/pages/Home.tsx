import { lazy, Suspense } from "react";
import { Architecture } from "../components/Architecture";
import { Ecosystem } from "../components/Ecosystem";
import { Faq } from "../components/Faq";
import { FinalCta } from "../components/FinalCta";
import { Hero } from "../components/Hero";
import { Industries } from "../components/Industries";
import { Integrations } from "../components/Integrations";
import { Intelligence } from "../components/Intelligence";
import { Modules } from "../components/Modules";
import { Pricing } from "../components/Pricing";
import { Process } from "../components/Process";
import { Security } from "../components/Security";
import { Why } from "../components/Why";
import { usePageTitle } from "../lib/hooks";

const Dashboard = lazy(() => import("../components/Dashboard").then((mod) => ({ default: mod.Dashboard })));

export function Home() {
  usePageTitle("SolveX ERP — One Platform. Every Part of Your Business.");

  return (
    <>
      <Hero />
      <Ecosystem />
      <Modules />
      <Suspense fallback={<div className="bg-[#F3F6FB] px-5 py-24 text-sm text-[#64748B]">Loading the workspace preview…</div>}>
        <Dashboard />
      </Suspense>
      <Intelligence />
      <Industries />
      <Process />
      <Why />
      <Integrations />
      <Security />
      <Architecture />
      <Pricing />
      <Faq />
      <FinalCta />
    </>
  );
}
