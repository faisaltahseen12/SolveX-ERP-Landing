import { Link } from "react-router-dom";

export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#2563EB" />
      <path
        fill="#fff"
        d="M7 9.2 12.6 16 7 22.8h3.3L16 17.6l5.7 5.2H25L19.4 16 25 9.2h-3.3L16 14.4 10.3 9.2H7z"
      />
      <circle cx="16" cy="16" r="1.35" fill="#0B1220" />
    </svg>
  );
}

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const text = tone === "light" ? "text-white" : "text-[#111827]";
  const muted = tone === "light" ? "text-white/70" : "text-[#64748B]";
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2.5 rounded-lg ${text}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <Mark />
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-[-0.03em]">
          SolveX <span className={`font-medium ${muted}`}>ERP</span>
        </span>
      </span>
    </Link>
  );
}
