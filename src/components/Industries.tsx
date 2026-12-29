import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2, Sparkles, Zap } from "lucide-react";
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

        <div className="mt-10 grid gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
          {/* Sleek Vertical Rail on Desktop / No-Scrollbar Strip on Mobile */}
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            role="tablist"
            aria-label="Industries"
          >
            {industries.map((item, idx) => {
              const isActive = item.id === active;
              return (
                <button
                  key={item.id}
                  id={`industry-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActive(item.id)}
                  className={`relative flex shrink-0 items-center justify-between gap-3 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    isActive
                      ? "text-white"
                      : "bg-white text-[#475569] ring-1 ring-[#E2E8F0]/80 hover:bg-[#F1F5F9] hover:text-[#0F172A] lg:bg-transparent lg:ring-0"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={reduced ? undefined : "industry-rail-pill"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-2xl bg-[#0B1220] shadow-[0_10px_28px_rgba(11,18,32,0.16)]"
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-2.5 truncate">
                    <span
                      className={`text-[11px] font-semibold tabular-nums ${
                        isActive ? "text-[#38BDF8]" : "text-[#94A3B8]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="truncate">{item.name}</span>
                  </span>
                  <ArrowUpRight
                    size={14}
                    className={`relative z-10 hidden shrink-0 transition-opacity lg:block ${
                      isActive ? "text-[#38BDF8] opacity-100" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Modern Unified Bento Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={reduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="grid gap-4"
            >
              {/* Top Dark-Accent Header + Live Operating Signals */}
              <div className="relative overflow-hidden rounded-[28px] bg-[#0B1220] p-6 text-white shadow-[0_24px_60px_rgba(11,18,32,0.16)] sm:p-8">
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#2563EB]/25 blur-[90px]" />
                <div className="relative flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-[#93C5FD] uppercase">
                    <Sparkles size={12} className="text-[#38BDF8]" />
                    {current.name}
                  </span>
                  <span className="text-xs text-slate-400">Illustrative workspace signals</span>
                </div>

                <h3 className="relative mt-4 max-w-2xl text-2xl font-semibold tracking-[-0.035em] text-white sm:text-3xl">
                  {current.summary}
                </h3>

                {/* 3 Inline Metric Cards */}
                <div className="relative mt-6 grid gap-3 sm:grid-cols-3">
                  {current.signals.map((signal, idx) => (
                    <motion.div
                      key={signal.label}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 backdrop-blur-sm"
                    >
                      <p className="text-[11px] font-medium text-slate-400">{signal.label}</p>
                      <p className="mt-1 text-2xl font-semibold tracking-[-0.03em] text-white">{signal.value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 3-Column Bento Breakdown: Challenges / Solutions / Benefits */}
              <div className="grid gap-4 md:grid-cols-3">
                <DetailCard
                  title="Challenges"
                  items={current.challenges}
                  icon={AlertCircle}
                  accentBg="bg-[#FEF3C7]"
                  accentText="text-[#D97706]"
                />
                <DetailCard
                  title="Solutions"
                  items={current.solutions}
                  icon={Zap}
                  accentBg="bg-[#EFF6FF]"
                  accentText="text-[#2563EB]"
                />
                <DetailCard
                  title="Benefits"
                  items={current.benefits}
                  icon={CheckCircle2}
                  accentBg="bg-[#ECFDF5]"
                  accentText="text-[#059669]"
                />
              </div>

              {/* Bottom Configured Modules Bar */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white px-5 py-4 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 text-[11px] font-semibold tracking-[0.12em] text-[#64748B] uppercase">
                    Modules:
                  </span>
                  {current.modules.map((module) => (
                    <span
                      key={module}
                      className="rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 text-xs font-medium text-[#1E293B]"
                    >
                      {module}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-[#64748B] sm:text-right">{current.note}</p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function DetailCard({
  title,
  items,
  icon: Icon,
  accentBg,
  accentText,
}: {
  title: string;
  items: string[];
  icon: typeof Zap;
  accentBg: string;
  accentText: string;
}) {
  return (
    <article className="flex flex-col rounded-3xl border border-[#E2E8F0] bg-white p-5 shadow-[0_12px_30px_rgba(15,23,42,0.03)]">
      <div className="flex items-center gap-2.5">
        <span className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${accentBg} ${accentText}`}>
          <Icon size={16} />
        </span>
        <p className="text-xs font-semibold tracking-[0.14em] text-[#0F172A] uppercase">{title}</p>
      </div>
      <ul className="mt-4 grid gap-2.5">
        {items.map((item) => (
          <li key={item} className="text-sm leading-6 text-[#475569]">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
