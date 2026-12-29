import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Logo } from "./Logo";

const columns = [
  {
    title: "Platform",
    links: [
      ["/#platform", "Overview"],
      ["/#solutions", "Features"],
      ["/#modules", "Modules"],
      ["/#integrations", "Integrations"],
    ],
  },
  {
    title: "Solutions",
    links: [
      ["/#industries", "Industries"],
      ["/#modules-business", "Business Suite"],
      ["/#pricing", "Enterprise"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["/help", "Documentation"],
      ["/help", "Help Center"],
      ["/#faq", "FAQs"],
      ["/contact", "Contact"],
    ],
  },
  {
    title: "Company",
    links: [
      ["/about", "About Us"],
      ["/privacy", "Privacy Policy"],
      ["/terms", "Terms & Conditions"],
    ],
  },
];

export function Footer() {
  const reduced = useReducedMotion();

  return (
    <footer className="relative overflow-hidden bg-[#070B14] text-slate-300">
      {/* Subtle animated top border shimmer */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10" />
      <motion.div
        aria-hidden="true"
        animate={reduced ? undefined : { x: ["-100%", "100%"] }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
        className="pointer-events-none absolute top-0 left-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[#38BDF8]/70 to-transparent"
      />

      <div className="mx-auto grid max-w-[1180px] gap-10 px-5 py-16 sm:px-8 md:grid-cols-6">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45 }}
          className="md:col-span-2"
        >
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
            One ecosystem for the work of running a business. SolveX ERP connects departments, records, and decisions.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium tracking-wide text-slate-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#22D3EE]" />
            A product by Solve-X Solutions
          </div>
        </motion.div>

        {columns.map((col, idx) => (
          <motion.div
            key={col.title}
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: 0.06 * (idx + 1) }}
          >
            <FooterCol title={col.title} links={col.links} />
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="border-t border-white/10"
      >
        <div className="mx-auto flex max-w-[1180px] flex-col gap-3 px-5 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {new Date().getFullYear()} Solve-X Solutions. All rights reserved.</p>
          <p>Social profiles are not published yet.</p>
        </div>
      </motion.div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[][] }) {
  return (
    <div>
      <p className="text-xs font-semibold tracking-[0.14em] text-slate-500 uppercase">{title}</p>
      <ul className="mt-4 grid gap-2.5">
        {links.map(([href, label]) => {
          const isHash = href.startsWith("/#") || href.startsWith("#");
          const inner = (
            <span className="group inline-flex items-center gap-1 text-sm whitespace-nowrap text-slate-300 transition-colors duration-200 hover:text-white">
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">{label}</span>
              <ArrowUpRight
                size={13}
                className="opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-75"
              />
            </span>
          );

          return (
            <li key={title + label}>
              {isHash ? <a href={href.replace(" ", "")}>{inner}</a> : <Link to={href}>{inner}</Link>}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
