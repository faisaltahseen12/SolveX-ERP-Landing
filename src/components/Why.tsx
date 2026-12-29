import { motion, useReducedMotion } from "framer-motion";
import {
  Blocks,
  Building2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  LineChart,
  Plug,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { whyFeatures } from "../data/site";
import { SectionHeading } from "./ui";

const featureIcons = [
  Layers,
  Blocks,
  GitBranch,
  Database,
  LineChart,
  Building2,
  ShieldCheck,
  TrendingUp,
  Plug,
  Cpu,
];

export function Why() {
  const reduced = useReducedMotion();

  return (
    <section id="solutions" className="section-anchor bg-[#F6F8FB]">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Why SolveX"
          title="Built to stay coherent as the business gets more complex."
          body="Ten platform choices that keep departments, branches, and decisions on the same system."
        />
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyFeatures.map((feature, index) => {
            const Icon = featureIcons[index % featureIcons.length];
            const isHeroCard = index === 0;
            const isSecondWide = index === 4;
            const isLast = index === 9;

            const spanClass = isHeroCard
              ? "sm:col-span-2 lg:col-span-2"
              : isSecondWide
                ? "lg:col-span-2"
                : isLast
                  ? "sm:col-span-2 lg:col-span-1"
                  : "";

            return (
              <motion.article
                key={feature.title}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.25) }}
                className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[28px] border p-6 transition duration-300 hover:-translate-y-1 ${spanClass} ${
                  isHeroCard
                    ? "border-[#1E293B] bg-[#0B1220] text-white shadow-[0_24px_60px_rgba(11,18,32,0.2)]"
                    : "border-[#E2E8F0] bg-white text-[#111827] shadow-[0_10px_30px_rgba(15,23,42,0.03)] hover:border-[#BFDBFE] hover:shadow-[0_20px_45px_rgba(15,23,42,0.06)]"
                }`}
              >
                {isHeroCard ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#2563EB]/25 blur-3xl"
                  />
                ) : null}

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-semibold tracking-[0.16em] uppercase ${
                        isHeroCard ? "text-[#93C5FD]" : "text-[#2563EB]"
                      }`}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                        isHeroCard
                          ? "bg-white/10 text-[#67E8F9] ring-1 ring-white/15"
                          : "bg-[#F8FAFC] text-[#2563EB] ring-1 ring-[#E2E8F0]"
                      }`}
                    >
                      <Icon size={17} />
                    </span>
                  </div>

                  <h3
                    className={`mt-5 text-xl font-semibold tracking-[-0.03em] ${
                      isHeroCard ? "text-white sm:text-2xl" : "text-[#0F172A]"
                    }`}
                  >
                    {feature.title}
                  </h3>
                  <p className={`mt-2.5 text-sm leading-6 ${isHeroCard ? "max-w-lg text-slate-300" : "text-[#64748B]"}`}>
                    {feature.body}
                  </p>
                </div>

                {isHeroCard || isSecondWide ? (
                  <div className="relative mt-6 flex flex-wrap gap-2">
                    {(isHeroCard
                      ? ["Finance", "Sales", "People", "Stock", "Projects"]
                      : ["Live Ledger", "Branch Rollups", "Zero Month-End Lag"]
                    ).map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          isHeroCard
                            ? "border border-white/10 bg-white/10 text-slate-200"
                            : "border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
