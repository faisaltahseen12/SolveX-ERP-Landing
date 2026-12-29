import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Activity, Layers } from "lucide-react";
import { industries } from "../data/industries";
import { SectionHeading } from "./ui";

export function Industries() {
  const [active, setActive] = useState(industries[0].id);
  const reduced = useReducedMotion();
  const current = industries.find((item) => item.id === active) ?? industries[0];

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("industry-")) return;
      const id = hash.replace("industry-", "");
      if (industries.some((item) => item.id === id)) setActive(id);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return (
    <section id="industries" className="section-anchor bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Industries"
          title="One ERP. Built for Every Industry."
          body="The same platform adapts to how a business actually operates. Specialized depth is configured or planned as an extension, not assumed on day one."
        />

        <div
          className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap"
          role="tablist"
          aria-label="Industries"
        >
          {industries.map((item) => {
            const isActive = item.id === active;
            return (
              <button
                key={item.id}
                id={`industry-${item.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(item.id)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-white"
                    : "bg-white text-[#475569] ring-1 ring-[#E2E8F0] hover:bg-[#F1F5F9] hover:text-[#0F172A]"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId={reduced ? undefined : "industry-tab-pill"}
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0B1220] shadow-sm"
                  />
                ) : null}
                <span className="relative z-10">{item.name}</span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]"
          >
            <article className="flex flex-col justify-between rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-[0_20px_50px_rgba(15,23,42,0.03)] sm:p-8">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#2563EB] uppercase">{current.name}</p>
                </div>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.035em] text-[#0F172A] sm:text-3xl">
                  {current.summary}
                </h3>
                <div className="mt-8 grid gap-6 border-t border-[#F1F5F9] pt-6 md:grid-cols-3">
                  <Column title="Challenges" items={current.challenges} dotColor="#F59E0B" />
                  <Column title="Solutions" items={current.solutions} dotColor="#2563EB" />
                  <Column title="Benefits" items={current.benefits} dotColor="#10B981" />
                </div>
              </div>

              <div className="mt-8 border-t border-[#F1F5F9] pt-6">
                <div className="flex flex-wrap gap-2">
                  {current.modules.map((module) => (
                    <span
                      key={module}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#334155]"
                    >
                      {module}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-sm leading-6 text-[#64748B]">{current.note}</p>
              </div>
            </article>

            <aside className="relative flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/10 bg-[#0B1220] p-6 text-white shadow-[0_24px_60px_rgba(11,18,32,0.22)] sm:p-7">
              <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#2563EB]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-[#22D3EE]/10 blur-3xl" />

              <div className="relative">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#93C5FD] uppercase">Illustrative preview</p>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#67E8F9]">
                    <Activity size={12} />
                    Live model
                  </span>
                </div>
                <p className="mt-2.5 text-sm leading-6 text-slate-400">
                  Sample operating signals for a fictional {current.name.toLowerCase()} workspace.
                </p>
                <div className="mt-6 grid gap-3">
                  {current.signals.map((signal, idx) => (
                    <motion.div
                      key={signal.label}
                      initial={reduced ? false : { opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.06 }}
                      className="group rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 transition hover:border-[#3B82F6]/40 hover:bg-white/[0.07]"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-medium text-slate-400">{signal.label}</p>
                        <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]/70" />
                      </div>
                      <p className="mt-1.5 text-3xl font-semibold tracking-[-0.04em] text-white">{signal.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                  <Layers size={14} className="text-[#60A5FA]" />
                  <span>Active module stack</span>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-slate-400">
                  {current.modules.join(" · ")}
                </p>
              </div>
            </aside>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Column({ title, items, dotColor }: { title: string; items: string[]; dotColor: string }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-[#64748B] uppercase">{title}</p>
      <ul className="mt-3.5 grid gap-3">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-[#334155]">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: dotColor }} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
