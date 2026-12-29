import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { faqs } from "../data/site";
import { SectionHeading } from "./ui";

export function Faq() {
  const [open, setOpen] = useState(0);
  const reduced = useReducedMotion();

  return (
    <section id="faq" className="section-anchor bg-white">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[0.75fr_1.25fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Straight answers before a demonstration."
          body="If you need a walkthrough of a specific module, save a demo request and name it in the note."
        />
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]"
        >
          {faqs.map((item, index) => {
            const expanded = open === index;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#2563EB]"
                  onClick={() => setOpen(expanded ? -1 : index)}
                >
                  <span className="text-base font-medium text-[#111827] sm:text-lg">{item.q}</span>
                  <Plus
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-[#2563EB] transition-transform duration-200 ${
                      expanded ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      initial={reduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 text-sm leading-7 text-[#64748B]">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
