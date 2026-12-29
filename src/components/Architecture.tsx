import { useState } from "react";
import { architectureLayers } from "../data/site";
import { SectionHeading } from "./ui";

export function Architecture() {
  const [active, setActive] = useState(0);
  const current = architectureLayers[active];

  return (
    <section id="architecture" className="section-anchor bg-white">
      <div className="mx-auto grid max-w-[1180px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <SectionHeading
          eyebrow="Architecture"
          title="Five layers. One operating record."
          body="The product is organized so experience, business logic, intelligence, data, and outside systems stay distinct."
        />
        <div className="grid gap-3">
          {architectureLayers.map((layer, index) => {
            const open = index === active;
            return (
              <button
                key={layer.name}
                type="button"
                aria-expanded={open}
                onClick={() => setActive(index)}
                className={`rounded-3xl border px-5 py-4 text-left transition ${open ? "border-[#BFDBFE] bg-[#F8FAFC] shadow-[0_16px_40px_rgba(15,23,42,0.05)]" : "border-[#E2E8F0] bg-white"}`}
                style={{ marginLeft: `${index * 10}px` }}
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-[-0.03em] text-[#111827]">{layer.name}</h3>
                  <span className="text-xs text-[#94A3B8]">0{index + 1}</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {layer.items.map((item) => (
                    <span key={item} className="rounded-full bg-white px-3 py-1 text-xs text-[#334155] ring-1 ring-[#E2E8F0]">
                      {item}
                    </span>
                  ))}
                </div>
                {open ? <p className="mt-3 max-w-xl text-sm leading-6 text-[#64748B]">{layer.detail}</p> : null}
              </button>
            );
          })}
        </div>
      </div>
      <p className="sr-only">{current.name}</p>
    </section>
  );
}
