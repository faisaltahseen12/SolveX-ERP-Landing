import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Calculator,
  CheckCircle2,
  Cloud,
  CreditCard,
  Landmark,
  Mail,
  MessageSquare,
  ShoppingBag,
  Webhook,
} from "lucide-react";
import { integrationGroups } from "../data/site";
import { SectionHeading } from "./ui";

const integrationIcons: Record<string, typeof CreditCard> = {
  payments: CreditCard,
  banking: Landmark,
  commerce: ShoppingBag,
  email: Mail,
  cloud: Cloud,
  accounting: Calculator,
  bi: BarChart3,
  apis: Webhook,
  comms: MessageSquare,
};

export function Integrations() {
  const [active, setActive] = useState(integrationGroups[0].id);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => {
        const idx = integrationGroups.findIndex((g) => g.id === prev);
        return integrationGroups[(idx + 1) % integrationGroups.length].id;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const current = integrationGroups.find((item) => item.id === active) ?? integrationGroups[0];
  const ActiveIcon = integrationIcons[current.id] ?? Webhook;

  return (
    <section id="integrations" className="section-anchor relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.88fr_1.12fr]">
        <div>
          <SectionHeading
            eyebrow="Integrations"
            title="Connect Your Entire Digital Business."
            body="Payments, banking, commerce, mail, cloud, and external APIs sit on an integration layer. These are connection capabilities, not announced partnerships."
          />
          <div className="mt-8 overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 shadow-[0_18px_45px_rgba(15,23,42,0.04)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white shadow-sm">
                      <ActiveIcon size={17} />
                    </span>
                    <p className="text-xs font-semibold tracking-[0.14em] text-[#2563EB] uppercase">{current.name}</p>
                  </div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#64748B] ring-1 ring-[#E2E8F0]">
                    API Layer
                  </span>
                </div>
                <ul className="mt-4 grid gap-2.5">
                  {current.examples.map((example, idx) => (
                    <motion.li
                      key={example}
                      initial={reduced ? false : { opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      className="flex items-center gap-3 rounded-2xl border border-[#E2E8F0]/70 bg-white px-4 py-3 text-sm font-medium text-[#111827] shadow-[0_2px_8px_rgba(15,23,42,0.02)]"
                    >
                      <CheckCircle2 size={15} className="shrink-0 text-[#2563EB]" />
                      {example}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Clean 3x3 Interactive Integration Matrix — zero overlapping */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="grid grid-cols-1 gap-3 sm:grid-cols-3"
        >
          {integrationGroups.map((group) => {
            const Icon = integrationIcons[group.id] ?? Webhook;
            const isActive = group.id === active;
            return (
              <motion.button
                key={group.id}
                type="button"
                aria-pressed={isActive}
                whileHover={reduced ? undefined : { y: -3 }}
                whileTap={reduced ? undefined : { scale: 0.98 }}
                onClick={() => {
                  setPaused(true);
                  setActive(group.id);
                }}
                className={`relative flex flex-col justify-between overflow-hidden rounded-3xl border p-5 text-left transition-colors duration-200 ${
                  isActive
                    ? "border-[#2563EB] bg-[#0B1220] text-white shadow-[0_20px_45px_rgba(11,18,32,0.18)]"
                    : "border-[#E2E8F0] bg-[#F8FAFC] text-[#111827] hover:border-[#93C5FD] hover:bg-white"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl transition-colors ${
                      isActive ? "bg-[#2563EB] text-white" : "bg-white text-[#2563EB] ring-1 ring-[#E2E8F0]"
                    }`}
                  >
                    <Icon size={18} />
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isActive ? "bg-[#22D3EE] shadow-[0_0_8px_#22D3EE]" : "bg-[#CBD5E1]"
                    }`}
                  />
                </div>
                <div className="mt-5">
                  <p className="text-sm font-semibold tracking-[-0.02em]">{group.name}</p>
                  <p className={`mt-1 text-xs ${isActive ? "text-slate-400" : "text-[#64748B]"}`}>
                    {group.examples.length} capabilities
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
