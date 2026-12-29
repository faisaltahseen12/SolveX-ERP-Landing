import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const modules = [
  {
    id: "finance",
    name: "Finance & Ledger",
    metric: "\$148,920",
    detail: "Reconciled across 4 entities",
    status: "Posted",
  },
  {
    id: "inventory",
    name: "Inventory & Stock",
    metric: "99.4%",
    detail: "1,420 SKUs committed",
    status: "In sync",
  },
  {
    id: "sales",
    name: "Sales & Orders",
    metric: "428",
    detail: "Invoices matched to stock",
    status: "Active",
  },
  {
    id: "people",
    name: "HR & Payroll",
    metric: "164",
    detail: "Next cycle approved",
    status: "Ready",
  },
];

const busTracks = [
  "M 240 0 L 240 24 L 116 24 L 116 48",
  "M 240 0 L 240 24 L 364 24 L 364 48",
  "M 240 0 L 240 24 L 116 24 L 116 48",
  "M 240 0 L 240 24 L 364 24 L 364 48",
];

const tickerEvents = [
  "Invoice #INV-2048 posted to General Ledger",
  "1,420 SKUs synchronized across 3 warehouses",
  "Order #SO-4821 matched to available stock",
  "Payroll cycle #14 approved across 4 branches",
];

export function HeroVisual() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % modules.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-[530px] select-none"
    >
      {/* Subtle ambient depth */}
      <div className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[radial-gradient(circle_at_50%_0%,rgba(37,99,235,0.16),transparent_68%)]" />

      <div className="relative overflow-hidden rounded-[24px] border border-white/[0.1] bg-[#0B111E]/95 p-5 shadow-[0_30px_85px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-6">
        {/* Top border light sweep */}
        {!reduced ? (
          <motion.div
            aria-hidden="true"
            animate={{ x: ["-100%", "200%"] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute top-0 left-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent"
          />
        ) : null}

        {/* Top SolveX Central Ledger node */}
        <div className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="grid h-8 w-8 place-items-center rounded-xl border border-white/15 bg-gradient-to-b from-[#1E293B] to-[#0F172A] text-[11px] font-semibold tracking-tight text-white shadow-inner">
              SX
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[-0.01em] text-white">SolveX Central Ledger</p>
              <p className="text-[11px] text-slate-400">Single source of truth · Real-time sync</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] font-medium tracking-wider text-slate-300 uppercase">
            <motion.span
              animate={reduced ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.15, 0.9] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]"
            />
            Live
          </span>
        </div>

        {/* Clean 1px architectural bus lines with smooth flowing pulse */}
        <svg viewBox="0 0 480 48" className="block h-11 w-full" aria-hidden="true">
          <path
            d="M 240 0 L 240 24 M 116 24 L 364 24 M 116 24 L 116 48 M 364 24 L 364 48"
            fill="none"
            stroke="rgba(255,255,255,0.09)"
            strokeWidth="1"
          />
          {!reduced ? (
            <motion.path
              key={activeIdx}
              d={busTracks[activeIdx]}
              fill="none"
              stroke="url(#busPulseGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              initial={{ pathLength: 0.32, pathOffset: 0, opacity: 0 }}
              animate={{ pathOffset: [0, 0.72], opacity: [0, 1, 0] }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            />
          ) : null}
          <defs>
            <linearGradient id="busPulseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="1" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* 2x2 Structured ERP Module Grid with gliding active ring & micro-charts */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {modules.map((mod, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="relative flex flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-left transition-colors duration-300"
              >
                {isActive ? (
                  <motion.span
                    layoutId={reduced ? undefined : "hero-card-active-ring"}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                    className="pointer-events-none absolute inset-0 rounded-2xl border border-[#3B82F6]/55 bg-[#101B33]/85 shadow-[0_12px_32px_rgba(37,99,235,0.16)]"
                  />
                ) : null}

                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-slate-300">{mod.name}</span>
                  <span
                    className={`text-[10px] font-medium tracking-wide uppercase transition-colors duration-300 ${
                      isActive ? "text-[#38BDF8]" : "text-slate-500"
                    }`}
                  >
                    {mod.status}
                  </span>
                </div>

                <div className="relative z-10 mt-3 flex items-end justify-between gap-2">
                  <div>
                    <span className="text-2xl font-semibold tracking-[-0.04em] text-white">{mod.metric}</span>
                    <p className="mt-1 text-[11px] text-slate-400">{mod.detail}</p>
                  </div>

                  {/* Subtle animated micro-visualization per card */}
                  {mod.id === "finance" ? (
                    <svg viewBox="0 0 48 20" className="h-5 w-12 shrink-0 overflow-visible" aria-hidden="true">
                      <motion.path
                        d="M 2 16 C 10 15, 14 9, 22 11 C 29 13, 35 4, 46 3"
                        fill="none"
                        stroke={isActive ? "#38BDF8" : "#475569"}
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        initial={reduced ? false : { pathLength: 0.2 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </svg>
                  ) : mod.id === "inventory" ? (
                    <div className="h-1.5 w-12 shrink-0 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={reduced ? false : { width: "40%" }}
                        animate={{ width: isActive ? "96%" : "82%" }}
                        transition={{ duration: 0.9, ease: "easeOut" }}
                        className={`h-full rounded-full ${isActive ? "bg-[#38BDF8]" : "bg-slate-500"}`}
                      />
                    </div>
                  ) : mod.id === "sales" ? (
                    <div className="flex h-5 items-end gap-1" aria-hidden="true">
                      {[45, 70, 58, 95].map((h, bIdx) => (
                        <motion.span
                          key={bIdx}
                          animate={
                            reduced
                              ? undefined
                              : { height: isActive ? [`${h * 0.7}%`, `${h}%`, `${h * 0.85}%`] : `${h * 0.75}%` }
                          }
                          transition={{ duration: 1.6, repeat: isActive ? Infinity : 0, delay: bIdx * 0.12 }}
                          className={`w-1.5 rounded-t-sm ${isActive ? "bg-[#38BDF8]" : "bg-slate-600"}`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  ) : (
                    <ArrowUpRight
                      size={15}
                      className={`shrink-0 transition-transform duration-300 ${
                        isActive ? "translate-x-0.5 -translate-y-0.5 text-[#38BDF8]" : "text-slate-600"
                      }`}
                    />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Smooth Live Event Ticker */}
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5 text-[11px]">
          <span className="shrink-0 font-medium text-slate-500 uppercase tracking-wider text-[10px]">Stream</span>
          <div className="relative h-4 flex-1 overflow-hidden text-right">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeIdx}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: "easeOut" }}
                className="truncate text-slate-300"
              >
                {tickerEvents[activeIdx]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
