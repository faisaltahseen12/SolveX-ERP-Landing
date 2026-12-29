import { useMemo, useState, type FormEvent } from "react";

type Intent = "demo" | "sales";

export type DemoPayload = {
  id: string;
  name: string;
  email: string;
  company: string;
  size: string;
  interest: string;
  message: string;
  plan: string;
  intent: Intent;
  savedAt: string;
};

const STORAGE_KEY = "solvex-demo-requests";

const sizes = ["1–20", "21–100", "101–500", "500+"];
const interests = [
  "Platform overview",
  "Finance and sales",
  "People and payroll",
  "Inventory and operations",
  "Multi-company setup",
  "Enterprise rollout",
];

function readSaved(): DemoPayload[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as DemoPayload[]) : [];
  } catch {
    return [];
  }
}

export function DemoForm({
  intent,
  plan = "",
  idPrefix,
  onSaved,
}: {
  intent: Intent;
  plan?: string;
  idPrefix: string;
  onSaved?: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [size, setSize] = useState("");
  const [interest, setInterest] = useState(intent === "sales" ? "Enterprise rollout" : "Platform overview");
  const [message, setMessage] = useState(plan ? `Interested in the ${plan} plan.` : "");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saved, setSaved] = useState<DemoPayload | null>(null);

  const title = useMemo(
    () => (intent === "sales" ? "Talk with the SolveX team" : "Request a product demonstration"),
    [intent],
  );

  function validate() {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = "Enter a valid work email.";
    if (company.trim().length < 2) next.company = "Enter your company name.";
    if (!size) next.size = "Select a company size.";
    if (message.length > 1000) next.message = "Keep the note under 1000 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!validate()) return;
    const payload: DemoPayload = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      size,
      interest,
      message: message.trim(),
      plan: plan || "Not specified",
      intent,
      savedAt: new Date().toISOString(),
    };
    const existing = readSaved();
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify([payload, ...existing].slice(0, 20)));
    } catch {
      /* The confirmation still stands in memory if storage is blocked. */
    }
    setSaved(payload);
    onSaved?.();
  }

  if (saved) {
    return (
      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6" role="status">
        <p className="text-xs font-medium tracking-[0.14em] text-[#2563EB] uppercase">Saved in this browser</p>
        <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[#111827]">Request noted, {saved.name.split(" ")[0]}.</h3>
        <p className="mt-3 text-sm leading-6 text-[#64748B]">
          This preview does not send data to a server. Your request for {saved.company} stays in this browser session so you can review it.
        </p>
        <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-[#64748B]">Email</dt>
            <dd className="font-medium text-[#111827]">{saved.email}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Interest</dt>
            <dd className="font-medium text-[#111827]">{saved.interest}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Plan</dt>
            <dd className="font-medium text-[#111827]">{saved.plan}</dd>
          </div>
          <div>
            <dt className="text-[#64748B]">Size</dt>
            <dd className="font-medium text-[#111827]">{saved.size}</dd>
          </div>
        </dl>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div>
        <h3 className="text-2xl font-semibold tracking-[-0.04em] text-[#111827]">{title}</h3>
        <p className="mt-2 text-sm leading-6 text-[#64748B]">
          Tell us what you want to see. The form keeps the request in this browser only.
          {plan ? ` Selected plan: ${plan}.` : ""}
        </p>
      </div>
      <Field id={`${idPrefix}-name`} label="Full name" error={errors.name}>
        <input id={`${idPrefix}-name`} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={inputClass} aria-invalid={Boolean(errors.name)} />
      </Field>
      <Field id={`${idPrefix}-email`} label="Work email" error={errors.email}>
        <input id={`${idPrefix}-email`} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={inputClass} aria-invalid={Boolean(errors.email)} />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id={`${idPrefix}-company`} label="Company" error={errors.company}>
          <input id={`${idPrefix}-company`} value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" className={inputClass} aria-invalid={Boolean(errors.company)} />
        </Field>
        <Field id={`${idPrefix}-size`} label="Company size" error={errors.size}>
          <select id={`${idPrefix}-size`} value={size} onChange={(e) => setSize(e.target.value)} className={inputClass} aria-invalid={Boolean(errors.size)}>
            <option value="">Select</option>
            {sizes.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </Field>
      </div>
      <Field id={`${idPrefix}-interest`} label="What should the conversation cover?">
        <select id={`${idPrefix}-interest`} value={interest} onChange={(e) => setInterest(e.target.value)} className={inputClass}>
          {interests.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </Field>
      <Field id={`${idPrefix}-message`} label="Note" error={errors.message}>
        <textarea id={`${idPrefix}-message`} value={message} onChange={(e) => setMessage(e.target.value)} rows={4} className={inputClass} aria-invalid={Boolean(errors.message)} />
      </Field>
      <button type="submit" className="h-11 rounded-full bg-[#2563EB] text-sm font-medium text-white transition hover:bg-[#1d4ed8]">
        {intent === "sales" ? "Save sales request" : "Save demo request"}
      </button>
    </form>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-[#111827] outline-none transition focus:border-[#2563EB]";

function Field({
  id,
  label,
  error,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-1.5 text-sm" htmlFor={id}>
      <span className="font-medium text-[#111827]">{label}</span>
      {children}
      {error ? <span className="text-xs text-red-600">{error}</span> : null}
    </label>
  );
}
