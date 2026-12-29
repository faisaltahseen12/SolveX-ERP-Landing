import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { pricingTiers } from "../data/site";
import { useDemo } from "../context/DemoContext";
import { SectionHeading } from "./ui";

export function Pricing() {
  const [yearly, setYearly] = useState(true);
  const { open } = useDemo();
  const reduced = useReducedMotion();

  return (
    <section id="pricing" className="section-anchor bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Pricing"
            title="Choose a starting shape. Confirm the commercial plan later."
            body="Figures below are indicative, for planning conversations. They are not a published price list and not an offer."
          />
          <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-[#E2E8F0]" role="group" aria-label="Billing period">
            <button
              type="button"
              aria-pressed={!yearly}
              onClick={() => setYearly(false)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                yearly ? "text-[#64748B]" : "text-white"
              }`}
            >
              {!yearly ? (
                <motion.span
                  layoutId={reduced ? undefined : "pricing-period-pill"}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#0B1220]"
                />
              ) : null}
              <span className="relative z-10">Monthly</span>
            </button>
            <button
              type="button"
              aria-pressed={yearly}
              onClick={() => setYearly(true)}
              className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                yearly ? "text-white" : "text-[#64748B]"
              }`}
            >
              {yearly ? (
                <motion.span
                  layoutId={reduced ? undefined : "pricing-period-pill"}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-[#0B1220]"
                />
              ) : null}
              <span className="relative z-10">Yearly</span>
            </button>
          </div>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {pricingTiers.map((tier, idx) => {
            const amount = yearly ? tier.yearly : tier.monthly;
            return (
              <motion.article
                key={tier.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className={`flex flex-col rounded-[28px] border p-6 transition duration-300 hover:-translate-y-1 ${
                  tier.featured
                    ? "border-[#2563EB] bg-[#0B1220] text-white shadow-[0_24px_60px_rgba(11,18,32,0.2)]"
                    : "border-[#E2E8F0] bg-white hover:border-[#BFDBFE] hover:shadow-[0_18px_40px_rgba(15,23,42,0.05)]"
                }`}
              >
                <p className={`text-xs tracking-[0.16em] uppercase ${tier.featured ? "text-[#93C5FD]" : "text-[#2563EB]"}`}>
                  {tier.name}
                </p>
                <p className={`mt-3 text-sm leading-6 ${tier.featured ? "text-slate-300" : "text-[#64748B]"}`}>
                  {tier.audience}
                </p>
                <p className="mt-6 text-4xl font-semibold tracking-[-0.05em]">
                  {amount === null ? "Custom" : `\$${amount}`}
                  {amount !== null ? (
                    <span className={`ml-1 text-sm font-medium ${tier.featured ? "text-slate-400" : "text-[#94A3B8]"}`}>
                      / month, indicative
                    </span>
                  ) : null}
                </p>
                <ul className="mt-6 grid flex-1 gap-2">
                  {tier.points.map((point) => (
                    <li key={point} className={`text-sm leading-6 ${tier.featured ? "text-slate-200" : "text-[#334155]"}`}>
                      {point}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => open(tier.action, tier.name)}
                  className={`mt-6 h-11 rounded-full text-sm font-medium transition ${
                    tier.featured ? "bg-white text-[#0B1220] hover:bg-slate-100" : "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                  }`}
                >
                  {tier.cta}
                </button>
              </motion.article>
            );
          })}
        </div>
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="mt-6 overflow-auto rounded-3xl border border-[#E2E8F0] bg-white"
        >
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="px-5 py-4 text-left text-xs tracking-[0.14em] text-[#94A3B8] uppercase">
              Comparison of the indicative plans
            </caption>
            <thead>
              <tr className="border-t border-[#E2E8F0] text-[#111827]">
                <th className="px-5 py-3 font-medium"> </th>
                <th className="px-5 py-3 font-medium">Starter</th>
                <th className="px-5 py-3 font-medium">Growth</th>
                <th className="px-5 py-3 font-medium">Enterprise</th>
              </tr>
            </thead>
            <tbody className="text-[#334155]">
              <Row
                label="Modules"
                cells={[
                  "Core finance, sales, people, inventory",
                  "Adds procurement, warehouse, projects",
                  "Full catalog, including AI assistant",
                ]}
              />
              <Row
                label="Customization"
                cells={["Standard roles and approvals", "Configurable workflows", "Designed around the operation"]}
              />
              <Row label="Structure" cells={["Single business focus", "Multi-branch", "Multi-company"]} />
              <Row label="Support" cells={["Email during setup", "Guided onboarding", "Implementation partnership"]} />
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
}

function Row({ label, cells }: { label: string; cells: string[] }) {
  return (
    <tr className="border-t border-[#E2E8F0]">
      <th className="px-5 py-3 font-medium text-[#111827]">{label}</th>
      {cells.map((cell) => (
        <td key={cell} className="px-5 py-3">
          {cell}
        </td>
      ))}
    </tr>
  );
}
