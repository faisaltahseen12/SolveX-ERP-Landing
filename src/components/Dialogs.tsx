import { useEffect, useRef } from "react";
import { DemoForm } from "./DemoForm";
import { useDemo } from "../context/DemoContext";

export function SiteDialogs() {
  const { state, close, open } = useDemo();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!state) return;
    const previous = document.activeElement as HTMLElement | null;
    const root = ref.current;
    document.body.style.overflow = "hidden";
    const focusable = () =>
      Array.from(root?.querySelectorAll<HTMLElement>("button, a, input, select, textarea") ?? []).filter(
        (node) => !node.hasAttribute("disabled"),
      );

    const timer = window.setTimeout(() => focusable()[0]?.focus(), 20);
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [state, close]);

  if (!state) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center p-3 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-[#080D18]/70 backdrop-blur-sm" aria-label="Close dialog" onClick={close} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="site-dialog-title"
        className="relative max-h-[90vh] w-full max-w-lg overflow-auto rounded-3xl border border-white/10 bg-[#F8FAFC] p-5 shadow-2xl sm:p-7"
      >
        <button type="button" className="absolute top-4 right-4 rounded-full px-2 py-1 text-sm text-[#64748B] hover:bg-white" onClick={close}>
          Close
        </button>
        {state.mode === "signin" ? (
          <div>
            <p id="site-dialog-title" className="text-2xl font-semibold tracking-[-0.04em] text-[#111827]">
              Sign-in is not connected
            </p>
            <p className="mt-3 text-sm leading-6 text-[#64748B]">
              This website introduces SolveX ERP. The operational application sign-in is not available in this preview, and no account is created here.
            </p>
            <button
              type="button"
              className="mt-6 h-11 rounded-full bg-[#2563EB] px-5 text-sm font-medium text-white"
              onClick={() => open("demo")}
            >
              Request a demo instead
            </button>
          </div>
        ) : (
          <div>
            <span id="site-dialog-title" className="sr-only">
              {state.mode === "sales" ? "Talk to sales" : "Request a demo"}
            </span>
            <DemoForm intent={state.mode} plan={state.plan} idPrefix="dialog" />
          </div>
        )}
      </div>
    </div>
  );
}
