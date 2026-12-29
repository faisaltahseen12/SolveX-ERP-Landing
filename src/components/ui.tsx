import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function Magnetic({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  return (
    <div
      ref={ref}
      className={`inline-flex ${className}`}
      onMouseMove={(event) => {
        if (reduced || !ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const x = event.clientX - (rect.left + rect.width / 2);
        const y = event.clientY - (rect.top + rect.height / 2);
        ref.current.style.transform = `translate(${x * 0.16}px, ${y * 0.22}px)`;
      }}
      onMouseLeave={() => {
        if (ref.current) ref.current.style.transform = "";
      }}
    >
      {children}
    </div>
  );
}

export function PrimaryLink({
  children,
  onClick,
  href,
  dark = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  dark?: boolean;
}) {
  const className =
    "inline-flex h-11 items-center justify-center rounded-full bg-[#2563EB] px-5 text-sm font-medium text-white shadow-[0_10px_30px_rgba(37,99,235,0.28)] transition hover:bg-[#1d4ed8]";
  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick} data-dark={dark}>
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  onClick,
  href,
  light = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  light?: boolean;
}) {
  const className = light
    ? "inline-flex h-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-5 text-sm font-medium text-[#111827] transition hover:border-[#CBD5E1]"
    : "inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 text-sm font-medium text-white transition hover:bg-white/10";
  if (href) {
    return (
      <a className={className} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  dark = false,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  body?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}
    >
      <p className={`text-xs font-medium tracking-[0.16em] uppercase ${dark ? "text-[#93C5FD]" : "text-[#2563EB]"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl ${dark ? "text-white" : "text-[#111827]"}`}
      >
        {title}
      </h2>
      {body ? (
        <p className={`mt-4 text-base leading-7 sm:text-lg ${dark ? "text-slate-300" : "text-[#64748B]"}`}>{body}</p>
      ) : null}
    </motion.div>
  );
}
