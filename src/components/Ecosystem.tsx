import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Loader2, Play } from "lucide-react";
import { SectionHeading } from "./ui";

const processes = [
  {
    id: "order-to-cash",
    name: "Order to Cash",
    summary: "Sales order confirmed, stock reserved, invoice posted to Finance.",
    stages: [
      { dept: "Sales", action: "Order #SO-4821 confirmed", tag: "Trigger" },
      { dept: "Inventory", action: "14 units reserved in Warehouse A", tag: "Stock Sync" },
      { dept: "Finance", action: "Invoice #INV-2048 generated", tag: "Ledger" },
      { dept: "Analytics", action: "Revenue forecast updated", tag: "Live BI" },
    ],
  },
  {
    id: "procure-to-pay",
    name: "Stock to Purchase",
    summary: "Low stock detected, PO approved, vendor bill reconciled.",
    stages: [
      { dept: "Inventory", action: "Reorder threshold reached (SKU-441)", tag: "Trigger" },
      { dept: "Procurement", action: "Purchase Order #PO-9102 issued", tag: "Approval" },
      { dept: "Operations", action: "Inbound shipment scheduled", tag: "Receiving" },
      { dept: "Finance", action: "Payable matched to receipt", tag: "Ledger" },
    ],
  },
  {
    id: "hire-to-pay",
    name: "Time to Payroll",
    summary: "Attendance verified, leave applied, payroll run finalized.",
    stages: [
      { dept: "HR", action: "Employee attendance & leave synced", tag: "Trigger" },
      { dept: "ERP Core", action: "Tax & allowance rules calculated", tag: "Rules" },
      { dept: "Payroll", action: "Pay run #PR-14 approved", tag: "Disburse" },
      { dept: "Finance", action: "Salary journal posted to GL", tag: "Ledger" },
    ],
  },
];

export function Ecosystem() {
  const [procIdx, setProcIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const reduced = useReducedMotion();

  const current = processes[procIdx];

  useEffect(() => {
    if (reduced) {
      setStepIdx(current.stages.length - 1);
      return;
    }
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= current.stages.length - 1) {
          setProcIdx((p) => (p + 1) % processes.length);
          return 0;
        }
        return prev + 1;
      });
    }, 1500);
    return () => window.clearInterval(timer);
  }, [procIdx, current.stages.length, reduced]);

  const progress = Math.round(((stepIdx + 1) / current.stages.length) * 100);

  return (
    <section id="platform" className="section-anchor relative overflow-hidden bg-[#F6F8FB]">
      <div className="light-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr]">
        {/* Left: Heading & Process Selector */}
        <div>
          <SectionHeading
            eyebrow="Platform"
            title="Your Entire Business. Connected."
            body="Bring every department, operation, and business process together through one unified platform."
          />

          <div className="mt-8 grid gap-2.5">
            {processes.map((proc, idx) => {
              const isActive = idx === procIdx;
              return (
                <button
                  key={proc.id}
                  type="button"
                  onClick={() => {
                    setProcIdx(idx);
                    setStepIdx(0);
                  }}
                  aria-pressed={isActive}
                  className={`relative rounded-2xl border p-4 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-transparent text-white"
                      : "border-[#E2E8F0] bg-white text-[#0F172A] hover:border-[#93C5FD]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={reduced ? undefined : "platform-process-pill"}
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-2xl bg-[#0B1220] shadow-[0_14px_34px_rgba(11,18,32,0.18)]"
                    />
                  ) : null}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-sm font-semibold">{proc.name}</span>
                    <span
                      className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                        isActive ? "text-[#38BDF8]" : "text-[#64748B]"
                      }`}
                    >
                      <Play size={11} className={isActive ? "fill-current" : ""} />
                      {isActive ? "Running" : "Run"}
                    </span>
                  </div>
                  <p className={`relative z-10 mt-1 text-xs leading-5 ${isActive ? "text-slate-300" : "text-[#64748B]"}`}>
                    {proc.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Live Running Process Engine */}
        <div className="relative overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.06)] sm:p-8">
          {/* Process Header + Progress Bar */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5">
                {!reduced ? (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2563EB] opacity-60" />
                ) : null}
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2563EB]" />
              </span>
              <span className="text-xs font-semibold tracking-[0.12em] text-[#0F172A] uppercase">
                {current.name} · Process Running
              </span>
            </div>
            <span className="rounded-full bg-[#EFF6FF] px-2.5 py-1 text-xs font-semibold text-[#2563EB]">
              {progress}%
            </span>
          </div>

          {/* Smooth Progress Track */}
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
            />
          </div>

          {/* Sequential Live Pipeline Steps */}
          <AnimatePresence mode="wait">
            <motion.ol
              key={current.id}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="relative mt-7 grid gap-3.5"
            >
              {current.stages.map((stage, idx) => {
                const isDone = idx < stepIdx || (reduced && idx === stepIdx);
                const isRunning = !reduced && idx === stepIdx;
                const isPending = !isDone && !isRunning;

                return (
                  <motion.li
                    key={stage.dept + stage.action}
                    animate={{
                      opacity: isPending ? 0.48 : 1,
                    }}
                    transition={{ duration: 0.25 }}
                    className={`relative flex items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-colors duration-300 ${
                      isRunning
                        ? "border-[#2563EB] bg-[#EFF6FF]/60 shadow-[0_8px_24px_rgba(37,99,235,0.08)]"
                        : isDone
                          ? "border-[#E2E8F0] bg-[#F8FAFC]"
                          : "border-[#F1F5F9] bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300 ${
                          isDone
                            ? "bg-[#10B981] text-white"
                            : isRunning
                              ? "bg-[#2563EB] text-white"
                              : "bg-[#F1F5F9] text-[#94A3B8]"
                        }`}
                      >
                        {isDone ? (
                          <Check size={14} strokeWidth={2.5} />
                        ) : isRunning ? (
                          <Loader2 size={14} className="animate-spin" />
                        ) : (
                          `0${idx + 1}`
                        )}
                      </span>
                      <div>
                        <p className="text-xs font-semibold text-[#0F172A]">{stage.dept}</p>
                        <p className="text-sm text-[#475569]">{stage.action}</p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium ${
                        isRunning
                          ? "bg-[#2563EB] text-white"
                          : isDone
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#F1F5F9] text-[#94A3B8]"
                      }`}
                    >
                      {isRunning ? "Processing" : isDone ? "Synced" : stage.tag}
                    </span>
                  </motion.li>
                );
              })}
            </motion.ol>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
