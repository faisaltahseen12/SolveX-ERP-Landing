import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BadgeCheck,
  BarChart3,
  Bot,
  Boxes,
  Building2,
  CalendarOff,
  ChartColumn,
  Clock,
  Factory,
  FileText,
  Files,
  GitBranch,
  GraduationCap,
  IdCard,
  Kanban,
  Landmark,
  LayoutDashboard,
  LineChart,
  ListChecks,
  MessagesSquare,
  MonitorSmartphone,
  PieChart,
  Plug,
  Receipt,
  Route,
  Settings2,
  Shield,
  ShoppingCart,
  Sparkles,
  Stamp,
  Target,
  TrendingUp,
  Truck,
  UserCircle,
  UserPlus,
  Users,
  Wallet,
  Warehouse,
  Workflow,
} from "lucide-react";

export type ModuleCategory = {
  id: string;
  label: string;
  summary: string;
  accent: string;
};

export type ErpModule = {
  name: string;
  description: string;
  category: string;
  icon: LucideIcon;
};

export const moduleCategories: ModuleCategory[] = [
  {
    id: "business",
    label: "Business Management",
    summary: "The commercial and financial core of the company.",
    accent: "#2563EB",
  },
  {
    id: "people",
    label: "Human Resource Management",
    summary: "People records, pay, time, and development in one place.",
    accent: "#4F8CFF",
  },
  {
    id: "operations",
    label: "Inventory & Operations",
    summary: "Stock, supply, production, and physical assets.",
    accent: "#0891B2",
  },
  {
    id: "projects",
    label: "Project & Workflow Management",
    summary: "Work, documents, and approvals that move across teams.",
    accent: "#1D4ED8",
  },
  {
    id: "intelligence",
    label: "Business Intelligence",
    summary: "Reporting and forecasts built on shared operational data.",
    accent: "#895CFF",
  },
  {
    id: "platform",
    label: "Advanced Platform Capabilities",
    summary: "Structure, access, automation, and connections around the core.",
    accent: "#0F172A",
  },
];

export const erpModules: ErpModule[] = [
  { name: "Executive Dashboard", category: "business", icon: LayoutDashboard, description: "A single view of revenue, cost, people, and operational pressure for leadership." },
  { name: "Finance & Accounting", category: "business", icon: Landmark, description: "Ledgers, journals, and financial position kept beside the activity that creates them." },
  { name: "Customer Relationship Management", category: "business", icon: Users, description: "Accounts, contacts, and follow-up history connected to sales and service work." },
  { name: "Sales Management", category: "business", icon: TrendingUp, description: "Quotations, orders, and pipeline movement without a separate sales silo." },
  { name: "Purchase Management", category: "business", icon: ShoppingCart, description: "Purchase requests and orders traced through to receipts and invoices." },
  { name: "Vendor Management", category: "business", icon: Building2, description: "Supplier records, terms, and performance kept available to procurement and finance." },
  { name: "Expense Management", category: "business", icon: Receipt, description: "Employee and operating expenses captured, reviewed, and posted with context." },
  { name: "Billing & Invoicing", category: "business", icon: FileText, description: "Customer billing drawn from orders, contracts, or project activity." },
  { name: "Employee Management", category: "people", icon: IdCard, description: "Core employee records, roles, and organizational placement." },
  { name: "Payroll Management", category: "people", icon: Wallet, description: "Pay runs prepared from attendance, leave, and approved adjustments." },
  { name: "Attendance Management", category: "people", icon: Clock, description: "Time presence collected for payroll, compliance reviews, and staffing." },
  { name: "Leave Management", category: "people", icon: CalendarOff, description: "Leave requests, balances, and approvals visible to employees and managers." },
  { name: "Recruitment Management", category: "people", icon: UserPlus, description: "Open roles and candidate progress through to a hire record." },
  { name: "Performance Management", category: "people", icon: Target, description: "Goals and reviews tied to the people they belong to, not a side spreadsheet." },
  { name: "Employee Self-Service", category: "people", icon: UserCircle, description: "A place for people to see their own records, requests, and pay documents." },
  { name: "Training & Development", category: "people", icon: GraduationCap, description: "Learning activity recorded against roles and development plans." },
  { name: "Inventory Management", category: "operations", icon: Boxes, description: "On-hand quantities, movements, and valuation shared with sales and finance." },
  { name: "Warehouse Management", category: "operations", icon: Warehouse, description: "Locations, transfers, and picking organized inside the same stock record." },
  { name: "Supply Chain Management", category: "operations", icon: Route, description: "Demand, supply, and inbound movement visible as one chain rather than separate lists." },
  { name: "Manufacturing Management", category: "operations", icon: Factory, description: "Production activity connected to materials, cost, and finished stock." },
  { name: "Production Planning", category: "operations", icon: Kanban, description: "Planned work sequenced against capacity, materials, and open orders." },
  { name: "Quality Management", category: "operations", icon: BadgeCheck, description: "Checks and nonconformance notes attached to the batch or job they affect." },
  { name: "Asset Management", category: "operations", icon: MonitorSmartphone, description: "Owned assets, assignment, and maintenance history kept with the business record." },
  { name: "Fleet Management", category: "operations", icon: Truck, description: "Vehicles, assignments, and operating cost gathered for logistics-heavy teams." },
  { name: "Project Management", category: "projects", icon: Kanban, description: "Projects, milestones, and commercial context in the same system as delivery work." },
  { name: "Task Management", category: "projects", icon: ListChecks, description: "Day-to-day work assigned, tracked, and closed without leaving the ERP." },
  { name: "Workflow Automation", category: "projects", icon: Workflow, description: "Repeatable handoffs routed with the rules your operation actually uses." },
  { name: "Document Management", category: "projects", icon: Files, description: "Files stored against the customer, vendor, employee, or project they belong to." },
  { name: "Team Collaboration", category: "projects", icon: MessagesSquare, description: "Comments and updates kept on the record, so context is not trapped in chat." },
  { name: "Approval Management", category: "projects", icon: Stamp, description: "Purchases, leave, expenses, and other requests follow a visible approval path." },
  { name: "Business Intelligence Dashboard", category: "intelligence", icon: PieChart, description: "Cross-module measures arranged for people who need the whole picture." },
  { name: "Advanced Analytics", category: "intelligence", icon: LineChart, description: "Deeper cuts of operational and financial data without a second database." },
  { name: "Financial Reporting", category: "intelligence", icon: BarChart3, description: "Statements and management reports sourced from the finance record." },
  { name: "Sales Reporting", category: "intelligence", icon: ChartColumn, description: "Pipeline, orders, and revenue views for commercial teams." },
  { name: "Operational Reporting", category: "intelligence", icon: Activity, description: "Throughput, stock, and delivery measures for people running the work." },
  { name: "Business Forecasting", category: "intelligence", icon: Sparkles, description: "Forward views built from history the platform already holds." },
  { name: "AI Business Assistant", category: "platform", icon: Bot, description: "Questions asked in plain language against the company's own ERP data." },
  { name: "Multi-Company Management", category: "platform", icon: Building2, description: "Separate legal entities managed without mixing their books or permissions." },
  { name: "Multi-Branch Management", category: "platform", icon: GitBranch, description: "Branches share a platform while keeping local operations distinct." },
  { name: "Role-Based Access Control", category: "platform", icon: Shield, description: "People see the modules, records, and actions their role allows." },
  { name: "Custom Business Workflows", category: "platform", icon: Settings2, description: "Approval routes and process steps shaped around how the organization works." },
  { name: "Third-Party Integrations", category: "platform", icon: Plug, description: "A connection layer for payments, commerce, mail, storage, and other systems." },
];
