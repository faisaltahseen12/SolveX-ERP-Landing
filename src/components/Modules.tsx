import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { erpModules, moduleCategories } from "../data/modules";
import { SectionHeading } from "./ui";

const COMPACT_LIMIT = 7;

export function Modules() {
  const [category, setCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const apply = () => {
      const hash = window.location.hash.replace("#", "");
      if (!hash.startsWith("modules")) return;
      const slug = hash.replace("modules-", "");
      setCategory(moduleCategories.some((item) => item.id === slug) ? slug : "all");
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return erpModules.filter((item) => {
      const categoryMatch = category === "all" || item.category === category;
      const text = `${item.name} ${item.description}`.toLowerCase();
      return categoryMatch && (!q || text.includes(q));
    });
  }, [category, query]);

  const isCompactMode = category === "all" && !query.trim() && !expanded;
  const visible = isCompactMode ? filtered.slice(0, COMPACT_LIMIT) : filtered;
  const activeMeta = moduleCategories.find((item) => item.id === category);

  return (
    <section id="modules" className="section-anchor bg-white">
      <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Modules"
            title="Every function. One directory."
            body="Forty-two capabilities, grouped the way a business is actually run."
          />
          <label className="relative block w-full max-w-sm">
            <span className="sr-only">Search modules</span>
            <Search className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-[#94A3B8]" size={16} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search modules..."
              className="h-11 w-full rounded-full border border-[#E2E8F0] bg-[#F8FAFC] pr-10 pl-10 text-sm text-[#0F172A] shadow-[0_2px_10px_rgba(15,23,42,0.02)] transition outline-none placeholder:text-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 text-[#94A3B8] transition hover:bg-[#E2E8F0]/60 hover:text-[#0F172A]"
              >
                <X size={14} />
              </button>
            ) : null}
          </label>
        </div>

        <div
          className="no-scrollbar mt-7 flex gap-2 overflow-x-auto pb-1 lg:flex-wrap"
          role="tablist"
          aria-label="Module categories"
        >
          <FilterButton
            active={category === "all"}
            onClick={() => {
              setCategory("all");
              setExpanded(false);
            }}
            reduced={!!reduced}
          >
            All
          </FilterButton>
          {moduleCategories.map((item) => (
            <FilterButton
              key={item.id}
              active={category === item.id}
              onClick={() => setCategory(item.id)}
              reduced={!!reduced}
            >
              {item.label}
            </FilterButton>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs font-medium text-[#64748B]" aria-live="polite">
            Showing <span className="font-semibold text-[#0F172A]">{visible.length}</span> of {filtered.length}
            {activeMeta ? ` in ${activeMeta.label}` : " capabilities"}.
          </p>
        </div>

        {visible.length === 0 ? (
          <p className="mt-8 rounded-3xl border border-dashed border-[#E2E8F0] bg-[#F8FAFC] px-6 py-12 text-center text-sm text-[#64748B]">
            No modules match that search.
          </p>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${category}-${expanded}-${query}`}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22 }}
              className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {visible.map((item, index) => {
                const featured = !query && index === 0;
                const Icon = item.icon;
                const catMeta = moduleCategories.find((categoryItem) => categoryItem.id === item.category);
                const accent = catMeta?.accent ?? "#2563EB";
                return (
                  <motion.article
                    key={item.name}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{ duration: 0.32, delay: Math.min(index * 0.03, 0.18) }}
                    className={`group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:bg-white hover:shadow-[0_16px_38px_rgba(15,23,42,0.06)] ${
                      featured ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 lg:p-6" : ""
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-0.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }}
                    />
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm ring-1 ring-[#E2E8F0]/80"
                          style={{ color: accent }}
                        >
                          <Icon size={17} />
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-medium tracking-[0.12em] text-[#64748B] uppercase ring-1 ring-[#E2E8F0]/70">
                          {catMeta?.label}
                        </span>
                      </div>
                      <h3
                        className={`mt-4 font-semibold tracking-[-0.03em] text-[#0F172A] ${
                          featured ? "text-xl sm:text-2xl" : "text-base"
                        }`}
                      >
                        {item.name}
                      </h3>
                      <p className={`mt-1.5 leading-6 text-[#64748B] ${featured ? "max-w-md text-sm sm:text-base" : "text-sm"}`}>
                        {item.description}
                      </p>
                    </div>

                    {featured ? (
                      <div className="mt-5 grid gap-2">
                        {["Shared master data", "Approval-aware activity", "Reports from the same record"].map((line) => (
                          <div
                            key={line}
                            className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0]/70 bg-white px-3.5 py-2 text-xs font-medium text-[#334155] sm:text-sm"
                          >
                            <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                            {line}
                          </div>
                        ))}
                      </div>
                    ) : null}
                  </motion.article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        )}

        {category === "all" && !query.trim() && filtered.length > COMPACT_LIMIT ? (
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-5 py-2.5 text-sm font-medium text-[#0F172A] transition hover:border-[#93C5FD] hover:bg-white hover:shadow-sm"
            >
              {expanded ? (
                <>
                  Show fewer modules
                  <ChevronUp size={16} className="text-[#2563EB]" />
                </>
              ) : (
                <>
                  Explore all {filtered.length} modules
                  <ChevronDown size={16} className="text-[#2563EB]" />
                </>
              )}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function FilterButton({
  active,
  children,
  onClick,
  reduced,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
  reduced: boolean;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active ? "text-white" : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#0F172A]"
      }`}
    >
      {active ? (
        <motion.span
          layoutId={reduced ? undefined : "module-tab-pill"}
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          className="absolute inset-0 rounded-full bg-[#0B1220] shadow-sm"
        />
      ) : null}
      <span className="relative z-10">{children}</span>
    </button>
  );
}
