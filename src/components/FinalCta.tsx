import { motion, useReducedMotion } from "framer-motion";
import { useDemo } from "../context/DemoContext";
import { GhostButton, Magnetic, PrimaryLink } from "./ui";

export function FinalCta() {
  const { open } = useDemo();
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#080D18] text-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
      <div className="dark-grid pointer-events-none absolute inset-0" />

      {/* Clean ambient orbital rings with orbiting light nodes (never colliding with text) */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2563EB]/20 blur-[110px]" />

        <motion.div
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 36, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 rounded-full border border-dashed border-white/[0.08]"
        >
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#38BDF8] shadow-[0_0_16px_#38BDF8]" />
          <span className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#818CF8] shadow-[0_0_14px_#818CF8]" />
        </motion.div>

        <motion.div
          animate={reduced ? undefined : { rotate: -360 }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="absolute inset-20 rounded-full border border-[#3B82F6]/20"
        >
          <span className="absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full bg-[#22D3EE] shadow-[0_0_14px_#22D3EE]" />
        </motion.div>
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative mx-auto max-w-3xl px-5 py-36 text-center sm:px-8"
      >
        <h2 className="text-4xl font-semibold tracking-[-0.05em] sm:text-6xl">
          Your Business Deserves a Smarter Operating System.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          Bring your people, processes, and business intelligence together with SolveX ERP.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Magnetic>
            <PrimaryLink onClick={() => open("demo")}>Request a Demo</PrimaryLink>
          </Magnetic>
          <Magnetic>
            <GhostButton href="#platform">Explore the Platform</GhostButton>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}
