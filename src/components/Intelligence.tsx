import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Bot, LineChart, Sparkles, Workflow } from "lucide-react";
import { SectionHeading } from "./ui";

const reply = [
  "Here is your business overview:",
  "Revenue increased by 18%.",
  "Operational expenses decreased by 7%.",
  "Sales performance improved.",
  "Inventory levels require attention.",
  "Recommended action: Review purchasing schedules and optimize stock allocation.",
];

const capabilities = [
  { icon: Sparkles, title: "Natural Language Business Queries", body: "Ask about performance in plain language instead of building a report first." },
  { icon: LineChart, title: "Intelligent Reports", body: "Summaries are drafted from the same operational record the modules already share." },
  { icon: Bot, title: "Predictive Analytics", body: "Forward views use history the platform holds. They are guidance, not a guarantee." },
  { icon: Sparkles, title: "Automated Insights", body: "Changes in revenue, cost, and stock can be surfaced without a manual export." },
  { icon: Bot, title: "Smart Recommendations", body: "The assistant can suggest a next review, such as purchasing or allocation." },
  { icon: Workflow, title: "Workflow Automation", body: "A recommendation can hand off into an approval or a task the team already runs." },
];

export function Intelligence() {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(reduced ? reply.length : 0);

  useEffect(() => {
    if (reduced) {
      setCount(reply.length);
      return;
    }
    setCount(0);
    const timer = window.setInterval(() => {
      setCount((current) => {
        if (current >= reply.length) {
          window.clearInterval(timer);
          return current;
        }
        return current + 1;
      });
    }, 700);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <section id="intelligence" className="section-anchor relative overflow-hidden bg-[#080D18] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#F3F6FB] to-transparent" />
      <div className="dark-grid pointer-events-none absolute inset-0 opacity-70" />
      <NeuralField />
      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <SectionHeading
            dark
            eyebrow="Intelligence"
            title="Not Just Business Management. Business Intelligence."
            body="Turn complex business information into clear insights, smarter decisions, and automated actions."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <Icon size={16} className="text-[#93C5FD]" />
                  <h3 className="mt-3 text-sm font-medium text-white">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-400">{item.body}</p>
                </article>
              );
            })}
          </div>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-[#0B1220]/80 p-4 shadow-[0_30px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6">
          <div className="flex items-center justify-between">
            <p className="text-xs tracking-[0.16em] text-[#93C5FD] uppercase">Capability preview</p>
            <button
              type="button"
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300"
              onClick={() => setCount(0)}
            >
              Replay
            </button>
          </div>
          <p className="mt-2 text-xs text-slate-500">Sample figures for a fictional company. Not a live analysis.</p>
          <div className="mt-5 rounded-2xl bg-white px-4 py-3 text-sm text-[#111827]">
            Analyze my company's performance this month.
          </div>
          <div className="mt-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm leading-7 text-slate-200" aria-live="polite">
            {reply.slice(0, count).map((line) => (
              <p key={line} className={line.startsWith("Recommended") ? "mt-3 text-[#A5F3FC]" : ""}>
                {line}
              </p>
            ))}
            {count < reply.length ? <span className="mt-2 inline-block h-4 w-1.5 animate-pulse bg-[#4F8CFF]" /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function NeuralField() {
  return (
    <svg className="pointer-events-none absolute top-16 right-0 h-[420px] w-[520px] opacity-40" viewBox="0 0 520 420" aria-hidden="true">
      {[
        [80, 70],
        [210, 40],
        [340, 90],
        [460, 50],
        [140, 180],
        [280, 160],
        [410, 200],
        [90, 300],
        [240, 280],
        [390, 320],
      ].map(([x, y], index, points) => (
        <g key={`${x}-${y}`}>
          {points.slice(index + 1, index + 3).map(([tx, ty]) => (
            <line key={`${tx}-${ty}`} x1={x} y1={y} x2={tx} y2={ty} stroke="#4F8CFF" strokeOpacity="0.35" />
          ))}
          <circle cx={x} cy={y} r="3.5" fill={index % 2 ? "#22D3EE" : "#895CFF"} />
        </g>
      ))}
    </svg>
  );
}
