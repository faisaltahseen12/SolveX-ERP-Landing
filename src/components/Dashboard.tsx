import { useMemo, useState } from "react";
import {
  Bell,
  Boxes,
  Kanban,
  Landmark,
  LayoutDashboard,
  LineChart as GrowthIcon,
  Search,
  Settings,
  ShoppingCart,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { SectionHeading } from "./ui";

type ViewId = "executive" | "finance" | "sales" | "hr" | "inventory" | "procurement" | "projects" | "analytics" | "settings";

const companies = [
  { id: "harbor", name: "Harbor & Co.", factor: 1 },
  { id: "northline", name: "Northline Studio", factor: 0.46 },
];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [82, 88, 91, 86, 97, 104, 101, 112, 118, 121, 128, 134];
const expenses = [61, 64, 66, 63, 70, 72, 74, 76, 79, 81, 84, 86];
const salesLines = [
  { name: "Direct", value: 46 },
  { name: "Partners", value: 28 },
  { name: "Recurring", value: 39 },
  { name: "Services", value: 21 },
];
const expenseSplit = [
  { name: "People", value: 42 },
  { name: "Operations", value: 23 },
  { name: "Facilities", value: 14 },
  { name: "Software", value: 11 },
  { name: "Other", value: 10 },
];
const pieColors = ["#2563EB", "#4F8CFF", "#22D3EE", "#895CFF", "#94A3B8"];

const sidebar = [
  { id: "executive" as const, label: "Dashboard", icon: LayoutDashboard },
  { id: "finance" as const, label: "Finance", icon: Landmark },
  { id: "sales" as const, label: "Sales", icon: TrendingUp },
  { id: "hr" as const, label: "HR", icon: Users },
  { id: "inventory" as const, label: "Inventory", icon: Boxes },
  { id: "procurement" as const, label: "Procurement", icon: ShoppingCart },
  { id: "projects" as const, label: "Projects", icon: Kanban },
  { id: "analytics" as const, label: "Analytics", icon: GrowthIcon },
  { id: "settings" as const, label: "Settings", icon: Settings },
];

const transactions = [
  ["INV-2041", "Northwind Retail", "Invoice", 18400],
  ["BILL-1188", "Atlas Freight", "Bill", -6200],
  ["INV-2044", "Harbor Clinic", "Invoice", 9600],
  ["EXP-332", "Field supplies", "Expense", -840],
  ["INV-2048", "Linea Studio", "Invoice", 12750],
];

const tasks = ["Review March close checklist", "Approve leave for operations", "Confirm safety stock for SKU-14", "Send project status to client"];
const approvals = ["PO-441 · packaging", "Expense · site visit", "Hire request · planner"];
const alerts = ["SKU-14 below reorder point", "Warehouse B transfer pending", "Three bills due this week"];
const activity = ["Sales order SO-883 confirmed", "Payroll preview generated", "Branch report refreshed"];

const notices = [
  "Sample close reminder for the fictional workspace.",
  "Two illustrative purchase approvals are waiting.",
  "Inventory alert is sample data, not a live feed.",
];

function money(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);
}

export function Dashboard() {
  const [view, setView] = useState<ViewId>("executive");
  const [companyId, setCompanyId] = useState(companies[0].id);
  const [companyOpen, setCompanyOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [notesOpen, setNotesOpen] = useState(false);
  const [readNotes, setReadNotes] = useState<number[]>([]);
  const [prefs, setPrefs] = useState({ alerts: true, approvals: true, digest: false });
  const company = companies.find((item) => item.id === companyId) ?? companies[0];
  const factor = company.factor;

  const series = useMemo(
    () => months.map((month, index) => ({ month, revenue: Math.round(revenue[index] * 1000 * factor), expenses: Math.round(expenses[index] * 1000 * factor) })),
    [factor],
  );
  const filteredTx = transactions.filter((row) => row.join(" ").toLowerCase().includes(query.toLowerCase()));
  const kpis = [
    ["Total Revenue", money(1284600 * factor)],
    ["Total Expenses", money(846220 * factor)],
    ["Net Profit", money(438380 * factor)],
    ["Active Employees", String(Math.round(186 * (factor === 1 ? 1 : 0.62)))],
    ["Pending Orders", String(Math.max(8, Math.round(42 * factor)))],
    ["Inventory Value", money(612450 * factor)],
  ];

  return (
    <section id="product" className="section-anchor bg-[#F3F6FB]">
      <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Product"
            title="A working picture of the workspace."
            body="Switch the sample company, open a module, and filter the lists. Every figure belongs to a fictional workspace and is labeled as a preview."
          />
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dashboard views">
            {(["executive", "finance", "analytics"] as const).map((item) => (
              <button key={item} type="button" role="tab" aria-selected={view === item} onClick={() => setView(item)} className={`rounded-full px-4 py-2 text-sm capitalize ${view === item ? "bg-[#0B1220] text-white" : "bg-white text-[#334155]"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#E2E8F0] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.08)]">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
            <div className="relative">
              <button type="button" className="rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-left text-sm" aria-expanded={companyOpen} onClick={() => setCompanyOpen((open) => !open)}>
                <span className="block text-[10px] tracking-wide text-[#94A3B8] uppercase">Sample workspace</span>
                {company.name}
              </button>
              {companyOpen ? (
                <div className="absolute z-10 mt-2 w-52 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-xl">
                  {companies.map((item) => (
                    <button key={item.id} type="button" className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-[#F8FAFC]" onClick={() => { setCompanyId(item.id); setCompanyOpen(false); }}>
                      {item.name}
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <label className="relative hidden w-64 sm:block">
              <span className="sr-only">Search sample records</span>
              <Search size={14} className="absolute top-1/2 left-3 -translate-y-1/2 text-[#94A3B8]" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sample records" className="h-9 w-full rounded-lg border border-[#E2E8F0] pr-3 pl-8 text-sm" />
            </label>
            <div className="flex items-center gap-2">
              <button type="button" className="relative rounded-lg border border-[#E2E8F0] p-2" aria-expanded={notesOpen} aria-label="Sample notifications" onClick={() => setNotesOpen((open) => !open)}>
                <Bell size={16} />
                {readNotes.length < notices.length ? <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#2563EB]" /> : null}
              </button>
              <div className="flex items-center gap-2 rounded-lg border border-[#E2E8F0] px-2 py-1">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0B1220] text-[10px] text-white">PU</span>
                <span className="hidden text-xs sm:block">
                  <span className="block font-medium">Preview user</span>
                  <span className="text-[#94A3B8]">No live account</span>
                </span>
              </div>
            </div>
          </div>
          {notesOpen ? (
            <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
              {notices.map((note, index) => (
                <button key={note} type="button" className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${readNotes.includes(index) ? "text-[#94A3B8]" : "text-[#111827]"}`} onClick={() => setReadNotes((items) => (items.includes(index) ? items : [...items, index]))}>
                  {note}
                </button>
              ))}
            </div>
          ) : null}
          <div className="grid lg:grid-cols-[210px_minmax(0,1fr)]">
            <aside className="bg-[#0F172A] p-3 text-slate-300">
              {sidebar.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button key={item.id} type="button" onClick={() => setView(item.id)} className={`mb-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${active ? "bg-white/10 text-white" : "hover:bg-white/5"}`}>
                    <Icon size={15} />
                    {item.label}
                  </button>
                );
              })}
            </aside>
            <div className="min-w-0 p-4">
              <p className="mb-3 text-[11px] tracking-[0.14em] text-[#94A3B8] uppercase">Illustrative sample data · {company.name}</p>
              {view === "settings" ? (
                <div className="grid max-w-lg gap-3">
                  {([
                    ["alerts", "Inventory alerts"],
                    ["approvals", "Approval reminders"],
                    ["digest", "Weekly management digest"],
                  ] as const).map(([key, label]) => (
                    <button key={key} type="button" aria-pressed={prefs[key]} onClick={() => setPrefs((current) => ({ ...current, [key]: !current[key] }))} className="flex items-center justify-between rounded-xl border border-[#E2E8F0] px-4 py-3 text-sm">
                      <span>{label}</span>
                      <span className={`rounded-full px-2 py-1 text-xs ${prefs[key] ? "bg-[#DBEAFE] text-[#1D4ED8]" : "bg-[#F1F5F9] text-[#64748B]"}`}>{prefs[key] ? "On" : "Off"}</span>
                    </button>
                  ))}
                  <p className="text-xs text-[#64748B]">These switches stay in the preview only.</p>
                </div>
              ) : (
                <>
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {(view === "executive" || view === "analytics" ? kpis : kpis.slice(0, view === "finance" ? 4 : 3)).map(([label, value]) => (
                      <article key={label} className="rounded-xl border border-[#E8EDF5] bg-[#FBFCFE] px-4 py-3">
                        <p className="text-xs text-[#64748B]">{label}</p>
                        <p className="mt-1 text-xl font-semibold tracking-[-0.04em] text-[#111827]">{value}</p>
                      </article>
                    ))}
                  </div>
                  <div className="mt-3 grid gap-3 xl:grid-cols-5">
                    <div className="h-64 rounded-xl border border-[#E8EDF5] p-3 xl:col-span-3">
                      <p className="text-sm font-medium">Monthly revenue and expenses</p>
                      <ResponsiveContainer width="100%" height="88%">
                        <AreaChart data={series}>
                          <CartesianGrid stroke="#E2E8F0" vertical={false} />
                          <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#94A3B8" />
                          <YAxis tick={{ fontSize: 11 }} stroke="#94A3B8" />
                          <Tooltip />
                          <Area type="monotone" dataKey="revenue" stroke="#2563EB" fill="#DBEAFE" name="Revenue" />
                          <Area type="monotone" dataKey="expenses" stroke="#895CFF" fill="#EDE9FE" name="Expenses" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="h-64 rounded-xl border border-[#E8EDF5] p-3 xl:col-span-2">
                      {view === "sales" ? <MiniBars title="Sales mix" /> : view === "hr" ? <PeopleList /> : view === "inventory" || view === "procurement" ? <AlertList title={view === "inventory" ? "Inventory alerts" : "Open purchasing"} items={view === "inventory" ? alerts : approvals} /> : (
                        <>
                          <p className="text-sm font-medium">Expense distribution</p>
                          <ResponsiveContainer width="100%" height="88%">
                            <PieChart>
                              <Pie data={expenseSplit} dataKey="value" nameKey="name" innerRadius={48} outerRadius={72} paddingAngle={2}>
                                {expenseSplit.map((entry, index) => <Cell key={entry.name} fill={pieColors[index]} />)}
                              </Pie>
                              <Tooltip />
                            </PieChart>
                          </ResponsiveContainer>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="mt-3 grid gap-3 lg:grid-cols-3">
                    <ListCard title="Recent transactions" items={filteredTx.map((row) => `${row[0]} · ${row[1]} · ${money(Number(row[3]) * factor)}`)} empty="No sample records match." />
                    <ListCard title={view === "projects" ? "Upcoming tasks" : "Pending approvals"} items={(view === "projects" ? tasks : approvals).filter((item) => item.toLowerCase().includes(query.toLowerCase()))} empty="Nothing matches." />
                    <div className="rounded-xl border border-[#E8EDF5] p-3">
                      <p className="text-sm font-medium">Business growth index</p>
                      <div className="h-36">
                        <ResponsiveContainer width="100%" height="100%">
                          <LineChart data={series}>
                            <Line type="monotone" dataKey="revenue" stroke="#22D3EE" strokeWidth={2} dot={false} name="Index" />
                            <Tooltip />
                          </LineChart>
                        </ResponsiveContainer>
                      </div>
                      <ul className="mt-2 grid gap-1 text-xs text-[#64748B]">
                        {activity.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MiniBars({ title }: { title: string }) {
  return (
    <>
      <p className="text-sm font-medium">{title}</p>
      <ResponsiveContainer width="100%" height="88%">
        <BarChart data={salesLines}>
          <CartesianGrid stroke="#E2E8F0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="#94A3B8" />
          <Tooltip />
          <Bar dataKey="value" fill="#2563EB" radius={4} />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}

function PeopleList() {
  return <AlertList title="Sample departments" items={["Operations · 64", "Commercial · 41", "Finance · 18", "People team · 9"]} />;
}

function AlertList({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <p className="text-sm font-medium">{title}</p>
      <ul className="mt-3 grid gap-2">
        {items.map((item) => <li key={item} className="rounded-lg bg-[#F8FAFC] px-3 py-2 text-sm text-[#334155]">{item}</li>)}
      </ul>
    </>
  );
}

function ListCard({ title, items, empty }: { title: string; items: string[]; empty: string }) {
  return (
    <div className="rounded-xl border border-[#E8EDF5] p-3">
      <p className="text-sm font-medium">{title}</p>
      <ul className="mt-3 grid gap-2">
        {items.length === 0 ? <li className="text-sm text-[#94A3B8]">{empty}</li> : items.slice(0, 4).map((item) => <li key={item} className="text-sm text-[#334155]">{item}</li>)}
      </ul>
    </div>
  );
}
