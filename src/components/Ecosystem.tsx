import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Database,
  Package,
  Receipt,
  Settings2,
  ShoppingCart,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import { ecosystemLinks, ecosystemNodes } from "../data/site";
import { SectionHeading } from "./ui";

const nodeIcons: Record<string, typeof Wallet> = {
  finance: Wallet,
  sales: TrendingUp,
  inventory: Package,
  procurement: ShoppingCart,
  hr: Users,
  payroll: Receipt,
  operations: Settings2,
  analytics: BarChart3,
};

export function Ecosystem() {
  const [active, setActive] = useState("finance");
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (paused || reduced) return;
    const timer = window.setInterval(() => {
      setActive((prev) => {
        const idx = ecosystemNodes.findIndex((n) => n.id === prev);
        return ecosystemNodes[(idx + 1) % ecosystemNodes.length].id;
      });
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, reduced]);

  const selected = ecosystemNodes.find((node) => node.id === active) ?? ecosystemNodes[0];
  const relation = ecosystemLinks.find((link) => link.a === active || link.b === active);
  const peerId = relation ? (relation.a === active ? relation.b : relation.a) : null;
  const peerNode = peerId ? ecosystemNodes.find((n) => n.id === peerId) : null;
  const SelectedIcon = nodeIcons[selected.id] ?? Database;
  const PeerIcon = peerNode ? (nodeIcons[peerNode.id] ?? Database) : Database;

  return (
    <section id="platform" className="section-anchor relative overflow-hidden bg-[#F6F8FB]">
      <div className="light-grid pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            eyebrow="Platform"
            title="Your Entire Business. Connected."
            body="Bring every department, operation, and business process together through one unified platform."
          />
          <div className="flex flex-wrap gap-2" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {ecosystemNodes.map((node) => {
              const Icon = nodeIcons[node.id] ?? Database;
              const isActive = node.id === active;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => {
                    setPaused(true);
                    setActive(node.id);
                  }}
                  aria-pressed={isActive}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "border border-[#E2E8F0] bg-white text-[#475569] hover:border-[#93C5FD] hover:text-[#0F172A]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId={reduced ? undefined : "platform-dept-pill"}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#0B1220] shadow-sm"
                    />
                  ) : null}
                  <Icon size={14} className="relative z-10" />
                  <span className="relative z-10">{node.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Modern Unified Data Stream Architecture Card */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="mt-10 overflow-hidden rounded-[32px] border border-[#E2E8F0] bg-white p-6 shadow-[0_24px_60px_rgba(15,23,42,0.05)] sm:p-10"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.id}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="grid items-center gap-8 lg:grid-cols-[1fr_auto_1fr_auto_1fr]"
            >
              {/* Source Department */}
              <div className="rounded-3xl border border-[#BFDBFE] bg-[#EFF6FF]/60 p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
                    <SelectedIcon size={20} />
                  </span>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#2563EB] uppercase ring-1 ring-[#BFDBFE]">
                    Source
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[#0F172A]">{selected.label}</h3>
                <p className="mt-1.5 text-sm leading-6 text-[#475569]">
                  Writes transactions and status updates directly to the central record.
                </p>
              </div>

              {/* Animated Stream 1 */}
              <FlowConnector reduced={!!reduced} label="Writes" />

              {/* Central ERP Core */}
              <div className="relative overflow-hidden rounded-3xl bg-[#0B1220] p-6 text-white shadow-[0_20px_50px_rgba(11,18,32,0.22)]">
                <div className="pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full bg-[#2563EB]/30 blur-2xl" />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-[#22D3EE] ring-1 ring-white/15">
                    <Database size={20} />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#67E8F9]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
                    Single Ledger
                  </span>
                </div>
                <h3 className="relative mt-4 text-xl font-semibold tracking-[-0.03em]">ERP Core</h3>
                <p className="relative mt-1.5 text-sm leading-6 text-slate-300">
                  Validates permissions, master data, and real-time balances in one database.
                </p>
              </div>

              {/* Animated Stream 2 */}
              <FlowConnector reduced={!!reduced} label="Syncs" />

              {/* Peer Department */}
              <div className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#0891B2] shadow-sm ring-1 ring-[#E2E8F0]">
                    <PeerIcon size={20} />
                  </span>
                  <span className="rounded-full bg-[#ECFEFF] px-2.5 py-1 text-[11px] font-semibold tracking-wide text-[#0891B2] uppercase ring-1 ring-[#CFFAFE]">
                    Connected Peer
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em] text-[#0F172A]">
                  {peerNode ? peerNode.label : "All Modules"}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-[#64748B]">
                  {relation ? relation.copy : "Every module reads from the same verified source of truth."}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function FlowConnector({ reduced, label }: { reduced: boolean; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 py-1 lg:px-1">
      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#64748B] uppercase">{label}</span>
      <div className="relative flex h-6 w-16 items-center justify-center overflow-hidden rounded-full bg-[#EFF6FF] ring-1 ring-[#BFDBFE]">
        {!reduced ? (
          <motion.span
            animate={{ x: [-24, 24] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#22D3EE]"
          />
        ) : (
          <ArrowRight size={14} className="text-[#2563EB]" />
        )}
      </div>
    </div>
  );
}
