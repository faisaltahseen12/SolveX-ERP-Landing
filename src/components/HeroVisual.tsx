import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  BarChart3,
  Cpu,
  FolderKanban,
  Handshake,
  Package,
  ShoppingCart,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";

const hubModules = [
  { id: "finance", label: "Finance", icon: Wallet, x: 18, y: 18, color: "#4F8CFF" },
  { id: "hr", label: "HR", icon: Users, x: 82, y: 18, color: "#22D3EE" },
  { id: "crm", label: "CRM", icon: Handshake, x: 11, y: 46, color: "#8B5CF6" },
  { id: "inventory", label: "Inventory", icon: Package, x: 89, y: 46, color: "#38BDF8" },
  { id: "sales", label: "Sales", icon: TrendingUp, x: 14, y: 74, color: "#34D399" },
  { id: "procurement", label: "Procurement", icon: ShoppingCart, x: 86, y: 74, color: "#818CF8" },
  { id: "projects", label: "Projects", icon: FolderKanban, x: 34, y: 90, color: "#60A5FA" },
  { id: "analytics", label: "Analytics", icon: BarChart3, x: 66, y: 90, color: "#67E8F9" },
];

function buildCurvePath(x: number, y: number) {
  const cx = 50;
  const cy = 48;
  const dx = x - cx;
  const dy = y - cy;
  const c1x = cx + dx * 0.45;
  const c1y = cy + dy * 0.12;
  const c2x = cx + dx * 0.72;
  const c2y = cy + dy * 0.88;
  return `M ${cx} ${cy} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${x} ${y}`;
}

export function HeroVisual() {
  const reduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % hubModules.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <div className="relative mx-auto h-[470px] w-full max-w-[560px] sm:h-[520px]">
      {/* Ambient radial backlight */}
      <div className="pointer-events-none absolute top-[48%] left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/20 blur-[105px]" />

      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative h-full w-full"
      >
        {/* Subtle expanding ripples arising smoothly from the central hub */}
        {!reduced ? (
          <div className="pointer-events-none absolute top-[48%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            {[0, 1].map((ring) => (
              <motion.div
                key={ring}
                initial={{ width: 108, height: 108, opacity: 0.42 }}
                animate={{ width: 390, height: 390, opacity: 0 }}
                transition={{
                  duration: 4.2,
                  repeat: Infinity,
                  delay: ring * 2.1,
                  ease: "easeOut",
                }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#38BDF8]/30"
              />
            ))}
          </div>
        ) : null}

        {/* Clean architectural orbital guides */}
        <div className="pointer-events-none absolute top-[48%] left-1/2 h-[216px] w-[216px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07]" />
        <div className="pointer-events-none absolute top-[48%] left-1/2 h-[368px] w-[368px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.08]" />

        {/* Smooth dotted-line pathways flowing from the central hub toward each module */}
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {hubModules.map((mod, idx) => {
            const pathD = buildCurvePath(mod.x, mod.y);
            const isHot = idx === activeIdx;
            return (
              <g key={mod.id}>
                {/* Subtle base track */}
                <path
                  d={pathD}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeWidth="0.3"
                  strokeDasharray="0.9 1.3"
                />

                {/* Smoothly flowing dotted line radiating outward from center */}
                <motion.path
                  d={pathD}
                  fill="none"
                  stroke={isHot ? mod.color : "rgba(147, 197, 253, 0.45)"}
                  strokeWidth={isHot ? "0.52" : "0.34"}
                  strokeLinecap="round"
                  strokeDasharray="0.8 1.6"
                  animate={reduced ? undefined : { strokeDashoffset: [0, -24] }}
                  transition={{
                    duration: isHot ? 2.4 : 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Smooth glowing dot traveling along the dotted path */}
                {!reduced ? (
                  <circle r={isHot ? "0.95" : "0.65"} fill={mod.color} opacity={isHot ? 0.95 : 0.75}>
                    <animateMotion
                      dur="2.8s"
                      begin={`${(idx * 0.35).toFixed(2)}s`}
                      repeatCount="indefinite"
                      path={pathD}
                    />
                  </circle>
                ) : null}
              </g>
            );
          })}
        </svg>

        {/* Professional Central SolveX Core Hub */}
        <div className="pointer-events-none absolute top-[48%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-[#0B1220]/90 p-1.5 shadow-[0_0_75px_rgba(37,99,235,0.45)] backdrop-blur-xl sm:h-32 sm:w-32">
            <motion.div
              animate={reduced ? undefined : { opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 rounded-full border border-[#38BDF8]/40"
            />
            <div className="flex h-full w-full flex-col items-center justify-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_32%_28%,#3B82F6_0%,#1D4ED8_42%,#0F172A_90%)] shadow-inner">
              <Cpu size={22} className="text-white drop-shadow-[0_0_10px_rgba(147,197,253,0.9)]" />
              <span className="mt-1.5 text-[10px] font-bold tracking-[0.16em] text-white uppercase">
                SolveX Hub
              </span>
            </div>
          </div>
        </div>

        {/* Module Nodes (no hover jump/tilt) */}
        {hubModules.map((mod, idx) => {
          const Icon = mod.icon;
          const isHot = idx === activeIdx;
          return (
            <motion.button
              key={mod.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              style={{
                left: `${mod.x}%`,
                top: `${mod.y}%`,
                transform: "translate(-50%, -50%)",
              }}
              initial={reduced ? false : { opacity: 0, scale: 0.85 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { duration: 0.45, delay: 0.08 + idx * 0.05 },
                scale: { duration: 0.45, delay: 0.08 + idx * 0.05 },
              }}
              className={`absolute z-10 flex items-center gap-2 rounded-2xl border px-3 py-2 text-xs font-semibold whitespace-nowrap backdrop-blur-md transition-colors duration-500 sm:px-3.5 sm:py-2.5 ${
                isHot
                  ? "border-white/30 bg-[#111C33]/95 text-white shadow-[0_12px_32px_rgba(37,99,235,0.35)]"
                  : "border-white/12 bg-[#0D1526]/85 text-slate-200 shadow-[0_10px_25px_rgba(0,0,0,0.4)]"
              }`}
            >
              <span
                className="inline-flex h-6 w-6 items-center justify-center rounded-lg transition-shadow duration-500"
                style={{
                  backgroundColor: `${mod.color}22`,
                  color: mod.color,
                  boxShadow: isHot ? `0 0 12px ${mod.color}66` : "none",
                }}
              >
                <Icon size={13} />
              </span>
              <span>{mod.label}</span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
