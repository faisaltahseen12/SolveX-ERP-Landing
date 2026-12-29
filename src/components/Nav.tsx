import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useDemo } from "../context/DemoContext";
import { industries } from "../data/industries";
import { moduleCategories } from "../data/modules";

const links = [
  { href: "/#platform", label: "Platform", id: "platform" },
  { href: "/#modules", label: "Modules", id: "modules", menu: "modules" as const },
  { href: "/#solutions", label: "Solutions", id: "solutions" },
  { href: "/#industries", label: "Industries", id: "industries", menu: "industries" as const },
  { href: "/#faq", label: "Resources", id: "faq", menu: "resources" as const },
  { href: "/#pricing", label: "Pricing", id: "pricing" },
];

export function Nav() {
  const { open } = useDemo();
  const [openMenu, setOpenMenu] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<"modules" | "industries" | null>(null);
  const [active, setActive] = useState("");
  const reduced = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = openMenu ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [openMenu]);

  useEffect(() => {
    const nodes = ["platform", "modules", "solutions", "industries", "pricing", "faq"]
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2"
      >
        Skip to content
      </a>

      <div className="relative z-20 mx-auto flex h-14 max-w-[1180px] items-center justify-between rounded-full border border-white/10 bg-[#0B1220]/85 px-3 shadow-[0_10px_40px_rgba(8,13,24,0.22)] backdrop-blur-xl sm:px-4">
        <Logo />
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <div key={link.label} className="group relative">
              <a
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  active === link.id ? "text-white" : "text-slate-300 hover:text-white"
                }`}
                aria-current={active === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
              {link.menu ? <DesktopMenu kind={link.menu} /> : null}
            </div>
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="rounded-full px-3 py-2 text-sm text-slate-200 transition hover:text-white"
            onClick={() => open("signin")}
          >
            Sign In
          </button>
          <button
            type="button"
            className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[#0B1220] transition hover:bg-slate-100"
            onClick={() => open("demo")}
          >
            Request a Demo
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:bg-white/10 lg:hidden"
          aria-expanded={openMenu}
          aria-controls="mobile-nav"
          onClick={() => setOpenMenu((value) => !value)}
        >
          <span className="sr-only">{openMenu ? "Close menu" : "Open menu"}</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={openMenu ? "close" : "open"}
              initial={reduced ? false : { opacity: 0, rotate: -45, scale: 0.8 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, rotate: 45, scale: 0.8 }}
              transition={{ duration: 0.16 }}
              className="flex items-center justify-center"
            >
              {openMenu ? <X size={18} /> : <Menu size={18} />}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      {/* Smooth Mobile Navigation Drawer + Backdrop */}
      <AnimatePresence>
        {openMenu ? (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={reduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduced ? undefined : { opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpenMenu(false)}
              className="fixed inset-0 z-10 bg-[#04070E]/65 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />

            <motion.div
              key="mobile-drawer"
              id="mobile-nav"
              initial={reduced ? false : { opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-20 mx-auto mt-2.5 max-h-[calc(100svh-5.5rem)] max-w-[1180px] overflow-y-auto rounded-[28px] border border-white/12 bg-[#0B1220]/98 p-5 text-white shadow-[0_28px_70px_rgba(0,0,0,0.6)] backdrop-blur-2xl lg:hidden"
            >
              <nav aria-label="Mobile navigation" className="grid gap-1">
                {links.map((link, idx) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={reduced ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.03 }}
                    onClick={() => setOpenMenu(false)}
                    className="flex items-center justify-between rounded-2xl px-3.5 py-3 text-base font-medium text-slate-100 transition hover:bg-white/[0.06]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight size={15} className="text-slate-500" />
                  </motion.a>
                ))}
              </nav>

              {/* Expandable Modules & Industries Accordions */}
              <div className="mt-3 grid gap-2 border-t border-white/10 pt-3">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={mobileGroup === "modules"}
                    onClick={() => setMobileGroup((g) => (g === "modules" ? null : "modules"))}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase"
                  >
                    <span>Explore Modules ({moduleCategories.length})</span>
                    <ChevronDown
                      size={15}
                      className={`text-slate-400 transition-transform duration-200 ${
                        mobileGroup === "modules" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileGroup === "modules" ? (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="grid gap-1 px-3 pb-3">
                          {moduleCategories.map((category) => (
                            <a
                              key={category.id}
                              href={`/#modules-${category.id}`}
                              className="rounded-xl px-3 py-2 text-sm text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                              onClick={() => setOpenMenu(false)}
                            >
                              {category.label}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02]">
                  <button
                    type="button"
                    aria-expanded={mobileGroup === "industries"}
                    onClick={() => setMobileGroup((g) => (g === "industries" ? null : "industries"))}
                    className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase"
                  >
                    <span>Industries ({industries.length})</span>
                    <ChevronDown
                      size={15}
                      className={`text-slate-400 transition-transform duration-200 ${
                        mobileGroup === "industries" ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {mobileGroup === "industries" ? (
                      <motion.div
                        initial={reduced ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduced ? undefined : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-2 gap-1 px-3 pb-3">
                          {industries.map((industry) => (
                            <a
                              key={industry.id}
                              href={`/#industry-${industry.id}`}
                              className="rounded-xl px-3 py-2 text-xs text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                              onClick={() => setOpenMenu(false)}
                            >
                              {industry.name}
                            </a>
                          ))}
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                <button
                  type="button"
                  className="h-11 rounded-full border border-white/15 bg-white/[0.03] text-sm font-medium text-white transition hover:bg-white/10"
                  onClick={() => {
                    setOpenMenu(false);
                    open("signin");
                  }}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="h-11 rounded-full bg-[#2563EB] text-sm font-medium text-white shadow-[0_10px_25px_rgba(37,99,235,0.4)] transition hover:bg-[#1D4ED8]"
                  onClick={() => {
                    setOpenMenu(false);
                    open("demo");
                  }}
                >
                  Request a Demo
                </button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function DesktopMenu({ kind }: { kind: "modules" | "industries" | "resources" }) {
  return (
    <div className="invisible absolute top-full left-1/2 z-50 w-[420px] -translate-x-1/2 pt-3 opacity-0 transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
      <div className="rounded-2xl border border-white/10 bg-[#0B1220] p-3 shadow-2xl">
        {kind === "modules" ? (
          <div className="grid gap-1">
            {moduleCategories.map((category) => (
              <a key={category.id} href={`/#modules-${category.id}`} className="rounded-xl px-3 py-2 hover:bg-white/5">
                <span className="block text-sm text-white">{category.label}</span>
                <span className="block text-xs text-slate-400">{category.summary}</span>
              </a>
            ))}
          </div>
        ) : null}
        {kind === "industries" ? (
          <div className="grid grid-cols-2 gap-1">
            {industries.map((industry) => (
              <a
                key={industry.id}
                href={`/#industry-${industry.id}`}
                className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5 hover:text-white"
              >
                {industry.name}
              </a>
            ))}
          </div>
        ) : null}
        {kind === "resources" ? (
          <div className="grid gap-1">
            <Link to="/help" className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5">
              Documentation
            </Link>
            <Link to="/help" className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5">
              Help Center
            </Link>
            <a href="/#faq" className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5">
              FAQs
            </a>
            <Link to="/contact" className="rounded-xl px-3 py-2 text-sm text-slate-200 hover:bg-white/5">
              Contact
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
