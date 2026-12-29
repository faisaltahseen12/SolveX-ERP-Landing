import { motion, useReducedMotion } from "framer-motion";
import { securityPoints } from "../data/site";
import { SectionHeading } from "./ui";

export function Security() {
  const reduced = useReducedMotion();

  return (
    <section id="security" className="section-anchor bg-[#F6F8FB]">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr]">
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative mx-auto h-80 w-80" aria-hidden="true">
            <div className="shield-ring absolute inset-6 rounded-full border border-[#93C5FD]/70" />
            <div
              className="shield-ring absolute inset-14 rounded-full border border-[#895CFF]/40"
              style={{ animationDuration: "42s" }}
            />
            <div className="absolute inset-0 grid place-items-center">
              <svg viewBox="0 0 120 140" className="h-48 w-40 drop-shadow-[0_20px_40px_rgba(37,99,235,0.25)]">
                <path d="M60 8 108 28v42c0 32-20 52-48 62C32 122 12 102 12 70V28L60 8z" fill="#0B1220" />
                <path d="M60 22 94 36v32c0 24-14 39-34 47-20-8-34-23-34-47V36L60 22z" fill="#2563EB" />
                <path
                  d="M44 70l10 10 22-24"
                  fill="none"
                  stroke="#fff"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-[#64748B]">
            Designed controls. No certification is claimed on this site.
          </p>
        </motion.div>
        <div>
          <SectionHeading
            eyebrow="Security"
            title="Your Business Data. Protected by Design."
            body="Access, authentication, encryption, and recovery are part of the platform design. This page does not claim a completed audit or a compliance certification."
          />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {securityPoints.map((point, idx) => (
              <motion.article
                key={point.title}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.24) }}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-[#BFDBFE] hover:shadow-[0_12px_28px_rgba(15,23,42,0.04)]"
              >
                <h3 className="text-sm font-semibold text-[#111827]">{point.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#64748B]">{point.body}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
