import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { steps } from "../data/site";
import { SectionHeading } from "./ui";

gsap.registerPlugin(ScrollTrigger);

export function Process() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !root.current) return;
    const section = root.current;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top 65%",
        end: "bottom 60%",
        onUpdate: (self) => {
          const next = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
          setActive((current) => (current === next ? current : next));
          const bar = section.querySelector<HTMLElement>("[data-progress]");
          if (bar) bar.style.transform = `scaleY(${Math.max(0.08, self.progress)})`;
        },
      });
    }, section);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={root} id="method" className="section-anchor bg-white">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          eyebrow="How it works"
          title="From Disconnected Operations to One Intelligent Ecosystem."
          body="Four moves, in the order a business can actually make them. Scroll the sequence, or choose a step directly."
        />
        <ol className="relative grid gap-3">
          <span className="absolute top-3 bottom-3 left-[27px] w-px bg-[#E2E8F0]" aria-hidden="true" />
          <span
            data-progress
            className="absolute top-3 bottom-3 left-[27px] w-px origin-top scale-y-[0.08] bg-[#2563EB]"
            style={reduced ? { transform: "scaleY(1)" } : undefined}
            aria-hidden="true"
          />
          {steps.map((step, index) => {
            const on = reduced || index <= active;
            return (
              <li key={step.n}>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-current={index === active ? "step" : undefined}
                  className={`relative grid w-full grid-cols-[56px_minmax(0,1fr)] gap-4 rounded-3xl border px-3 py-4 text-left transition ${
                    index === active ? "border-[#BFDBFE] bg-[#F8FAFC]" : "border-transparent"
                  }`}
                >
                  <span className={`relative z-10 grid h-8 w-8 place-items-center rounded-full text-xs font-semibold ${on ? "bg-[#2563EB] text-white" : "bg-[#E2E8F0] text-[#64748B]"}`}>
                    {step.n}
                  </span>
                  <span>
                    <span className="block text-xl font-semibold tracking-[-0.03em] text-[#111827]">{step.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-[#64748B]">{step.body}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
