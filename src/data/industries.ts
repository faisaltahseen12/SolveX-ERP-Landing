export type Industry = {
  id: string;
  name: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  benefits: string[];
  modules: string[];
  note: string;
  signals: { label: string; value: string }[];
};

export const industries: Industry[] = [
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary: "Plan production, keep materials available, and see cost without stitching five tools together.",
    challenges: [
      "Planning, stock, and purchasing live in different files.",
      "Quality issues are discovered after the job has moved on.",
      "Product cost is hard to explain at month end.",
    ],
    solutions: [
      "Connect production planning, inventory, procurement, quality notes, and finance.",
      "Treat specialized shop-floor controls as configurable extensions.",
      "Give leadership one view of orders, materials, and margin.",
    ],
    benefits: ["Clearer material availability", "Fewer purchasing surprises", "Cost discussed with the job, not after it"],
    modules: ["Production Planning", "Inventory Management", "Purchase Management", "Quality Management", "Finance & Accounting"],
    note: "Advanced manufacturing execution and machine-level controls are presented as configurable extensions, not as a finished industry edition.",
    signals: [
      { label: "Open jobs", value: "18" },
      { label: "Material holds", value: "3" },
      { label: "Jobs on plan", value: "14" },
    ],
  },
  {
    id: "retail",
    name: "Retail & E-commerce",
    summary: "Sell, replenish, and understand customers from the same stock and order record.",
    challenges: [
      "Store, warehouse, and online orders disagree about available stock.",
      "Purchasing reacts late to what actually sold.",
      "Customer history is separated from the transaction.",
    ],
    solutions: [
      "Bring sales, stock, purchasing, customer records, and reporting together.",
      "Treat point-of-sale and storefront connections as integration work, not assumed partnerships.",
      "Keep promotions and channel-specific checkout as configurable extensions.",
    ],
    benefits: ["One stock position", "Faster replenishment decisions", "Sales reporting from real orders"],
    modules: ["Sales Management", "Inventory Management", "Purchase Management", "Customer Relationship Management", "Sales Reporting"],
    note: "POS hardware and marketplace connectors are connection capabilities. They are not prebuilt partnerships.",
    signals: [
      { label: "Open orders", value: "126" },
      { label: "Low-stock SKUs", value: "22" },
      { label: "Channels", value: "3" },
    ],
  },
  {
    id: "wholesale",
    name: "Wholesale & Distribution",
    summary: "Move product from suppliers to customers with pricing, stock, and credit in view.",
    challenges: [
      "Large orders outrun what the warehouse can confirm.",
      "Customer pricing and credit terms sit outside the order.",
      "Inbound and outbound shipments are tracked apart.",
    ],
    solutions: [
      "Connect sales orders, inventory, procurement, vendor terms, and finance.",
      "Use warehouse and supply modules to follow the physical movement.",
      "Extend route planning only where the operation needs it.",
    ],
    benefits: ["Orders checked against stock", "Cleaner customer terms", "Purchasing aligned to demand"],
    modules: ["Sales Management", "Warehouse Management", "Supply Chain Management", "Vendor Management", "Billing & Invoicing"],
    note: "Carrier-specific labels and trade-compliance packs can be added as future extensions.",
    signals: [
      { label: "Orders to pick", value: "41" },
      { label: "Inbound POs", value: "16" },
      { label: "Credit holds", value: "4" },
    ],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    summary: "Run the business around care delivery: people, supplies, vendors, and billing operations.",
    challenges: [
      "Staff administration is separate from procurement and stock.",
      "Clinical supplies are reordered from memory.",
      "Operational reporting arrives too late for administrators.",
    ],
    solutions: [
      "Use HR, procurement, inventory, billing, and operational reporting as the business layer.",
      "Keep clinical records and regulated care systems outside this ERP scope unless explicitly integrated later.",
      "Configure approval paths for purchasing and staffing requests.",
    ],
    benefits: ["Staff and supply data in one place", "Clearer purchasing", "Administration reports on demand"],
    modules: ["Employee Management", "Purchase Management", "Inventory Management", "Billing & Invoicing", "Operational Reporting"],
    note: "SolveX is not presented as a clinical records system. Care-specific workflows would be scoped as extensions or integrations.",
    signals: [
      { label: "Staff on rota", value: "86" },
      { label: "Supply alerts", value: "7" },
      { label: "Open invoices", value: "29" },
    ],
  },
  {
    id: "education",
    name: "Education",
    summary: "Coordinate staff, finance, assets, and campus operations without a stack of departmental tools.",
    challenges: [
      "Departments keep their own budgets and vendor lists.",
      "Staff leave and payroll are reconciled by hand.",
      "Asset and facility records are incomplete.",
    ],
    solutions: [
      "Centralize finance, HR, procurement, assets, and approvals.",
      "Give department leads reporting without full administrative access.",
      "Treat student information systems as external platforms to connect when needed.",
    ],
    benefits: ["Shared vendor and budget picture", "Cleaner staff administration", "Assets that can be found"],
    modules: ["Finance & Accounting", "Employee Management", "Leave Management", "Asset Management", "Approval Management"],
    note: "Admissions, learning management, and student records are adjacent systems, not assumed modules.",
    signals: [
      { label: "Departments", value: "12" },
      { label: "Open approvals", value: "9" },
      { label: "Assets tracked", value: "640" },
    ],
  },
  {
    id: "construction",
    name: "Construction",
    summary: "Follow projects, costs, subcontractors, and materials job by job.",
    challenges: [
      "Job cost is assembled after invoices arrive.",
      "Site purchases bypass the agreed vendor path.",
      "Project status and finance disagree.",
    ],
    solutions: [
      "Run projects, procurement, expenses, vendors, and finance as one job record.",
      "Use approvals so site spending stays visible.",
      "Add estimating or scheduling depth as a configured extension if the firm needs it.",
    ],
    benefits: ["Job cost seen earlier", "Vendor spend under control", "Project and finance teams share facts"],
    modules: ["Project Management", "Purchase Management", "Expense Management", "Vendor Management", "Financial Reporting"],
    note: "Specialist estimating, BIM, and site-diary tools are not claimed as built-in products.",
    signals: [
      { label: "Active jobs", value: "11" },
      { label: "Cost alerts", value: "5" },
      { label: "Pending bills", value: "23" },
    ],
  },
  {
    id: "logistics",
    name: "Logistics & Transportation",
    summary: "Coordinate fleet, warehouses, orders, and the cost of moving goods.",
    challenges: [
      "Dispatch, warehousing, and invoicing use different statuses.",
      "Fleet cost is invisible until fuel and maintenance pile up.",
      "Customers ask for updates the team has to reconstruct.",
    ],
    solutions: [
      "Connect fleet, warehouse, sales orders, and billing.",
      "Report operational throughput next to cost.",
      "Treat telematics and carrier networks as integrations.",
    ],
    benefits: ["Orders tied to movement", "Fleet cost visible", "Fewer status mismatches"],
    modules: ["Fleet Management", "Warehouse Management", "Sales Management", "Billing & Invoicing", "Operational Reporting"],
    note: "Live GPS telematics and carrier marketplaces are connection targets, not included partnerships.",
    signals: [
      { label: "Vehicles active", value: "34" },
      { label: "Shipments today", value: "57" },
      { label: "Delayed legs", value: "6" },
    ],
  },
  {
    id: "services",
    name: "Professional Services",
    summary: "Run clients, projects, people, and billing as one professional practice.",
    challenges: [
      "Utilization lives in a spreadsheet beside the accounting system.",
      "Project overruns appear only when the invoice is late.",
      "Knowledge and documents are scattered across inboxes.",
    ],
    solutions: [
      "Combine CRM, projects, time-aware staffing, documents, and billing.",
      "Use reporting to see work in progress against revenue.",
      "Configure engagement workflows per practice.",
    ],
    benefits: ["Projects linked to clients", "Billing closer to delivery", "Documents stored on the engagement"],
    modules: ["Customer Relationship Management", "Project Management", "Employee Management", "Billing & Invoicing", "Document Management"],
    note: "Practice-specific billing rules can be configured. They are not a one-size template for every profession.",
    signals: [
      { label: "Open engagements", value: "27" },
      { label: "Unbilled work", value: "14" },
      { label: "Approvals", value: "8" },
    ],
  },
  {
    id: "hospitality",
    name: "Hospitality",
    summary: "Coordinate property operations, staff, purchasing, and guest-facing commercial activity.",
    challenges: [
      "Outlets and departments purchase separately.",
      "Staff scheduling and payroll are reconciled late.",
      "Managers lack a daily operating picture.",
    ],
    solutions: [
      "Use inventory, procurement, HR, billing, and the executive dashboard for the business layer.",
      "Connect property-management or POS tools where a property already has them.",
      "Keep guest-stay systems as external platforms rather than claiming a full property suite.",
    ],
    benefits: ["Shared purchasing", "Staff data ready for payroll", "A daily management view"],
    modules: ["Inventory Management", "Purchase Management", "Payroll Management", "Billing & Invoicing", "Executive Dashboard"],
    note: "Reservations, housekeeping boards, and POS tills are integration or extension territory.",
    signals: [
      { label: "Outlets", value: "4" },
      { label: "Purchase requests", value: "15" },
      { label: "Shift gaps", value: "3" },
    ],
  },
  {
    id: "financial",
    name: "Financial Services",
    summary: "Give a financial organization a controlled operating system for people, vendors, and internal operations.",
    challenges: [
      "Internal operations are less controlled than the client business.",
      "Access to finance and HR data is broader than it should be.",
      "Audit questions take days to reconstruct.",
    ],
    solutions: [
      "Apply role-based access, audit-friendly activity history, finance, and vendor controls.",
      "Use reporting for internal performance, not for regulated client advice.",
      "Scope client accounting or portfolio tools separately from this ERP.",
    ],
    benefits: ["Tighter internal access", "Clearer vendor and cost control", "Activity that can be reviewed"],
    modules: ["Finance & Accounting", "Role-Based Access Control", "Vendor Management", "Approval Management", "Financial Reporting"],
    note: "SolveX is not presented as a core banking, trading, or regulatory reporting platform.",
    signals: [
      { label: "Entities", value: "3" },
      { label: "Open approvals", value: "11" },
      { label: "Roles defined", value: "18" },
    ],
  },
];
