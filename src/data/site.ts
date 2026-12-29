export const faqs = [
  {
    q: "What is SolveX ERP?",
    a: "SolveX ERP is a modular enterprise resource planning platform. It is designed to connect departments, keep business information in one environment, automate repeatable work, and surface reporting from that shared record.",
  },
  {
    q: "Which business modules does SolveX ERP offer?",
    a: "The platform is organized across business management, human resources, inventory and operations, projects and workflow, business intelligence, and advanced platform capabilities. The module directory on this site lists the full set, from finance and CRM through payroll, warehouse, projects, analytics, and access control.",
  },
  {
    q: "Can SolveX ERP be customized?",
    a: "Yes. Workflows, approvals, roles, and the modules an organization switches on are meant to be configured around how that business operates. Industry-specific depth can be planned as an extension rather than assumed on day one.",
  },
  {
    q: "Does it support multiple branches?",
    a: "Multi-branch management is part of the platform design. Branches can share one environment while keeping local operations, reporting, and permissions distinct.",
  },
  {
    q: "Can I manage multiple companies?",
    a: "Multi-company management is included so separate legal entities can be operated without mixing their financial records or access rules.",
  },
  {
    q: "Is it suitable for small businesses?",
    a: "Yes. A smaller organization can start with the modules it needs, such as finance, sales, inventory, and people, and add depth as the operation grows. The same platform is intended to scale toward more complex structures.",
  },
  {
    q: "Can I integrate existing applications?",
    a: "The platform is designed with an integration layer for payments, banking feeds, commerce, mail, storage, external reporting, and other APIs. These are connection capabilities. They are not claimed as existing partnerships.",
  },
  {
    q: "Does it support role-based permissions?",
    a: "Role-based access control is a core platform capability. People can be limited to the modules, records, and actions required for their work, and activity can be reviewed.",
  },
  {
    q: "Can I add more modules in the future?",
    a: "The architecture is modular. An organization can begin with a focused set and introduce additional modules as processes are ready to move onto the platform.",
  },
  {
    q: "How can I request a product demonstration?",
    a: "Use Request a Demo anywhere on this site. The form asks for your name, work email, company, and what you want to see. This marketing preview stores the request in your browser only. It is not sent to a server.",
  },
];

export const pricingTiers = [
  {
    id: "starter",
    name: "Starter",
    audience: "For small businesses ready to replace disconnected tools.",
    monthly: 79,
    yearly: 66,
    cta: "Find Your Plan",
    action: "demo" as const,
    points: [
      "Core finance, sales, and invoicing",
      "Employee records and leave",
      "Inventory basics",
      "Executive dashboard",
      "Standard roles and approvals",
      "Email support during setup",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    audience: "For expanding organizations adding branches and deeper operations.",
    monthly: 219,
    yearly: 186,
    cta: "Find Your Plan",
    action: "demo" as const,
    featured: true,
    points: [
      "Everything in Starter",
      "Procurement, warehouse, and projects",
      "Multi-branch operations",
      "Operational and sales reporting",
      "Configurable workflows",
      "Guided onboarding",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    audience: "For large organizations and complex, multi-company operations.",
    monthly: null,
    yearly: null,
    cta: "Talk to Sales",
    action: "sales" as const,
    points: [
      "Full module catalog",
      "Multi-company management",
      "Advanced analytics and forecasting",
      "AI business assistant",
      "Integration design",
      "Implementation partnership",
    ],
  },
];

export const whyFeatures = [
  {
    title: "Unified Business Management",
    body: "Finance, sales, people, inventory, and projects share one operating picture instead of exporting to each other.",
    span: "wide" as const,
  },
  {
    title: "Modular Architecture",
    body: "Start with the processes you are ready to move. Add modules without replatforming the business.",
    span: "tall" as const,
  },
  {
    title: "Customizable Workflows",
    body: "Approvals and handoffs follow the path your teams already trust, then make that path visible.",
    span: "base" as const,
  },
  {
    title: "Centralized Data",
    body: "A central ERP record is the source for transactions, master data, and the reports built on top.",
    span: "base" as const,
  },
  {
    title: "Real-Time Reporting",
    body: "Operational and financial views read the same activity, so leadership is not waiting on a month-end extract.",
    span: "wide" as const,
  },
  {
    title: "Multi-Branch Operations",
    body: "Local branches keep their work distinct while the organization sees across them.",
    span: "base" as const,
  },
  {
    title: "Role-Based Permissions",
    body: "Access follows responsibility. Sensitive actions stay with the roles that should perform them.",
    span: "base" as const,
  },
  {
    title: "Scalable Infrastructure",
    body: "The platform is designed to grow from a single team to a multi-company operation without a new product.",
    span: "base" as const,
  },
  {
    title: "Third-Party Integrations",
    body: "Payments, commerce, mail, storage, and external APIs connect through an integration layer.",
    span: "base" as const,
  },
  {
    title: "Intelligent Automation",
    body: "Repeatable checks, reminders, and recommendations reduce the work of chasing the process.",
    span: "base" as const,
  },
];

export const integrationGroups = [
  {
    id: "payments",
    name: "Payment Gateways",
    examples: ["Card processors", "Wallet payments", "Payment links"],
  },
  {
    id: "banking",
    name: "Banking Systems",
    examples: ["Bank statement feeds", "Payout files", "Reconciliation imports"],
  },
  {
    id: "commerce",
    name: "E-commerce",
    examples: ["Storefront orders", "Catalog sync", "Fulfillment status"],
  },
  {
    id: "email",
    name: "Email Platforms",
    examples: ["Transactional mail", "Shared inboxes", "Statement delivery"],
  },
  {
    id: "cloud",
    name: "Cloud Infrastructure",
    examples: ["File storage", "Identity providers", "Hosted environments"],
  },
  {
    id: "accounting",
    name: "Accounting Tools",
    examples: ["Journal export", "Tax handoff", "External ledgers"],
  },
  {
    id: "bi",
    name: "Business Intelligence",
    examples: ["Warehouse export", "External dashboards", "Scheduled extracts"],
  },
  {
    id: "apis",
    name: "External APIs",
    examples: ["REST connections", "Webhooks", "Partner endpoints"],
  },
  {
    id: "comms",
    name: "Communication Platforms",
    examples: ["Team notifications", "Calendar events", "Approval alerts"],
  },
];

export const securityPoints = [
  { title: "Role-Based Access Control", body: "Modules, records, and actions are limited to the roles that need them." },
  { title: "Secure Authentication", body: "Sign-in is designed around protected credentials and session control." },
  { title: "Data Encryption", body: "The platform is designed to protect data in transit and at rest." },
  { title: "Audit Trails", body: "Sensitive changes can be traced to the person, time, and record involved." },
  { title: "Permission Management", body: "Administrators adjust access as teams, branches, and companies change." },
  { title: "Backup & Recovery", body: "The operating model includes backup and recovery procedures for business data." },
  { title: "Multi-Tenant Architecture", body: "Company data is separated so one organization does not read another." },
  { title: "User Activity Monitoring", body: "Administrators can review activity when a process or access question comes up." },
];

export const architectureLayers = [
  {
    name: "Presentation Layer",
    items: ["Web Application", "Mobile Application", "Employee Portal"],
    detail: "Experience surfaces designed to sit on the same business core. This site introduces the product. It is not the operational application.",
  },
  {
    name: "Application Layer",
    items: ["ERP Modules", "Business Logic", "Workflow Engine"],
    detail: "Modules apply shared rules for orders, people, stock, finance, and the approvals that connect them.",
  },
  {
    name: "Intelligence Layer",
    items: ["Analytics", "AI Assistant", "Reporting"],
    detail: "Reporting and the assistant read the operational record so insight is not a separate project.",
  },
  {
    name: "Data Layer",
    items: ["Centralized Database", "Data Processing", "Storage"],
    detail: "Master data and transactions land in one environment, then feed processing and documents.",
  },
  {
    name: "Integration Layer",
    items: ["External APIs", "Payment Gateways", "Third-Party Systems"],
    detail: "Outside systems connect at the edge. Connections are capabilities, not announced partnerships.",
  },
];

export const steps = [
  {
    n: "01",
    title: "Connect",
    body: "Bring departments, teams, branches, and the tools they already depend on into one operating conversation.",
  },
  {
    n: "02",
    title: "Centralize",
    body: "Move customers, vendors, employees, stock, and financial activity into a shared business record.",
  },
  {
    n: "03",
    title: "Automate",
    body: "Route the repetitive work: approvals, reminders, status changes, and the handoffs between teams.",
  },
  {
    n: "04",
    title: "Optimize",
    body: "Use live reporting and the assistant to see what changed, and decide what to do next.",
  },
];

export const heroApps = ["Finance", "HR", "CRM", "Inventory", "Sales", "Procurement", "Projects", "Analytics"];

export const ecosystemNodes = [
  { id: "finance", label: "Finance", x: 18, y: 24 },
  { id: "sales", label: "Sales", x: 80, y: 20 },
  { id: "inventory", label: "Inventory", x: 84, y: 54 },
  { id: "procurement", label: "Procurement", x: 68, y: 84 },
  { id: "hr", label: "HR", x: 16, y: 52 },
  { id: "payroll", label: "Payroll", x: 22, y: 82 },
  { id: "operations", label: "Operations", x: 40, y: 14 },
  { id: "analytics", label: "Analytics", x: 46, y: 86 },
];

export const ecosystemLinks = [
  { a: "finance", b: "sales", copy: "Finance and sales share invoices, receipts, and the revenue picture." },
  { a: "sales", b: "inventory", copy: "Sales commits stock that inventory can actually confirm." },
  { a: "inventory", b: "procurement", copy: "Inventory demand becomes purchasing work before the shelf is empty." },
  { a: "hr", b: "payroll", copy: "HR records, time, and leave feed the payroll run." },
  { a: "operations", b: "analytics", copy: "Operational activity is what analytics is allowed to explain." },
];
