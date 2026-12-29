import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useDemo } from "../context/DemoContext";
import { GhostButton, Magnetic, PrimaryLink } from "./ui";
import { HeroVisual } from "./HeroVisual";

export function Hero() {
  const { open } = useDemo();
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#080D18] text-white">
      <div className="dark-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-[#2563EB]/20 blur-3xl" />
      <div className="mx-auto grid min-h-[100svh] max-w-[1180px] items-center gap-12 px-5 pt-28 pb-16 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:pt-32">
        <div>
          <motion.a
            href="#intelligence"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
            Introducing Intelligent Business Management
          </motion.a>
          <motion.h1
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 max-w-xl text-4xl leading-[1.05] font-semibold tracking-[-0.055em] sm:text-6xl"
          >
            One Platform.
            <span className="text-gradient mt-1 block">Every Part of Your Business.</span>
          </motion.h1>
          <motion.p
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg"
          >
            Manage your entire business ecosystem with SolveX ERP. Connect teams, streamline operations, automate workflows, and transform business data into intelligent decisions — all from one powerful platform.
          </motion.p>
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Magnetic>
              <PrimaryLink href="#platform">
                Explore SolveX ERP
                <ArrowRight className="ml-2" size={16} />
              </PrimaryLink>
            </Magnetic>
            <Magnetic>
              <GhostButton onClick={() => open("demo")}>Book a Demo</GhostButton>
            </Magnetic>
          </motion.div>
          <p className="mt-6 text-xs tracking-[0.14em] text-slate-500 uppercase">A product by Solve-X Solutions</p>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
