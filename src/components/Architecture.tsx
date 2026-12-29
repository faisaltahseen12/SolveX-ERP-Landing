import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Cpu, Database, LineChart, Monitor, Plug, Sparkles } from "lucide-react";
import { SectionHeading } from "./ui";

const nodes = [
  {
    id: "presentation",
    title: "Presentation Apps",
    sub: "Web · Mobile · Portal",
    icon: Monitor,
    color: "#2563EB",
    bg: "#EFF6FF",
    x: 11,
    y: 22,
  },
  {
    id: "integration",
    title: "Integration Layer",
    sub: "APIs · Payments · Gateways",
    icon: Plug,
    color: "#0891B2",
    bg: "#ECFEFF",
    x: 11,
    y: 78,
  },
  {
    id: "application",
    title: "Application Engine",
    sub: "Modules · Workflow Rules",
    icon: Cpu,
    color: "#F59E0B",
    bg: "#FEF3C7",
    x: 38,
    y: 44,
  },
  {
    id: "intelligence",
    title: "Intelligence Layer",
    sub: "AI Assistant · Insights",
    icon: Sparkles,
    color: "#7C3AED",
    bg: "#F5F3FF",
    x: 38,
    y: 84,
  },
  {
    id: "data",
    title: "Centralized Data",
    sub: "ERP Database · Storage",
    icon: Database,
    color: "#0284C7",
    bg: "#E0F2FE",
    x: 65,
    y: 44,
  },
  {
    id: "forecasting",
    title: "ML & Forecasting",
    sub: "Demand · Predictions",
    icon: LineChart,
    color: "#10B981",
    bg: "#ECFDF5",
    x: 89,
    y: 28,
  },
  {
    id: "bi",
    title: "Executive BI",
    sub: "Reports · Live Dashboards",
    icon: BarChart3,
    color: "#0F172A",
    bg: "#F1F5F9",
    x: 89,
    y: 78,
  },
];

const connectors = [
  { n: "1", path: "M 17 22 L 24 22 L 24 44 L 31 44", badgeX: 27, badgeY: 36 },
  { n: "", path: "M 17 78 L 24 78 L 24 44 L 31 44", badgeX: 0, badgeY: 0 },
  { n: "2", path: "M 38 54 L 38 74", badgeX: 41.5, badgeY: 64 },
  { n: "3", path: "M 45 44 L 58 44", badgeX: 51.5, badgeY: 37 },
  { n: "4", path: "M 72 44 L 77 44 L 77 28 L 82 28", badgeX: 77, badgeY: 21 },
  { n: "5", path: "M 65 54 L 65 78 L 82 78", badgeX: 71, badgeY: 71 },
];

export function Architecture() {
  const reduced = useReducedMotion();

  return (
    <section id="architecture" className="section-anchor bg-white">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <SectionHeading
          eyebrow="Architecture"
          title="Five layers. One operating record."
          body="How presentation surfaces, external integrations, business logic, AI intelligence, and centralized data connect in one clean flow."
          align="center"
        />

        {/* Desktop Cloud-Style Architecture Flowchart */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
          className="relative mt-12 hidden h-[460px] w-full overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-[#F8FAFC] shadow-[0_20px_50px_rgba(15,23,42,0.04)] md:block"
        >
          {/* Orthogonal SVG Connectors + Arrowheads + Numbered Step Badges */}
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <defs>
              <marker id="archArrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
                <path d="M 1 1 L 8 5 L 1 9 z" fill="#475569" />
              </marker>
            </defs>

            {connectors.map((conn, idx) => (
              <g key={conn.path}>
                <path
                  d={conn.path}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="0.28"
                  strokeLinejoin="round"
                  markerEnd="url(#archArrow)"
                />
                {!reduced ? (
                  <circle r="0.55" fill="#2563EB" opacity="0.9">
                    <animateMotion
                      dur="2.8s"
                      begin={`${(idx * 0.45).toFixed(2)}s`}
                      repeatCount="indefinite"
                      path={conn.path}
                    />
                  </circle>
                ) : null}
              </g>
            ))}
          </svg>

          {/* Crisp Circular Step Number Badges (1..5) */}
          {connectors
            .filter((c) => c.n)
            .map((conn) => (
              <span
                key={`badge-${conn.n}`}
                style={{ left: `${conn.badgeX}%`, top: `${conn.badgeY}%` }}
                className="pointer-events-none absolute z-10 flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white shadow-[0_4px_12px_rgba(37,99,235,0.35)] ring-4 ring-[#F8FAFC]"
              >
                {conn.n}
              </span>
            ))}

          {/* Architecture System Nodes */}
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <motion.div
                key={node.id}
                initial={reduced ? false : { opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                style={{ left: `${node.x}%`, top: `${node.y}%` }}
                className="absolute z-10 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_10px_25px_rgba(15,23,42,0.06)]"
                  style={{ color: node.color }}
                >
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundColor: node.bg }}
                  >
                    <Icon size={22} />
                  </div>
                </div>
                <p className="mt-2.5 text-sm font-semibold tracking-[-0.02em] text-[#0F172A] whitespace-nowrap">
                  {node.title}
                </p>
                <p className="mt-0.5 text-[11px] text-[#64748B] whitespace-nowrap">{node.sub}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mobile Clean Numbered Flow */}
        <div className="mt-8 grid gap-3 md:hidden">
          {nodes.map((node, idx) => {
            const Icon = node.icon;
            return (
              <div
                key={node.id}
                className="flex items-center gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white"
                  style={{ color: node.color }}
                >
                  <Icon size={20} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#0F172A]">{node.title}</p>
                  <p className="text-xs text-[#64748B]">{node.sub}</p>
                </div>
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-[11px] font-bold text-white">
                  {idx + 1}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
