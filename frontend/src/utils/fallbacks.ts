import type { BlogPost, Project, SiteProfile, Testimonial } from "../types/api";

export const siteFallback: SiteProfile = {
  name: "Sagar Kumar Sadana",
  positioning: "Python & Django Developer helping businesses automate operations, manage customers, and build scalable web applications.",
  primaryCta: "Get a Free Consultation",
  secondaryCta: "View Projects",
  email: "hello@sagarsadana.dev",
  phone: "+91 98765 43210",
  services: [
    { title: "Custom Web Applications", price: "Starting at ₹75,000", items: ["CRM Systems", "Inventory Systems", "ERP Modules", "Booking Platforms", "Internal Dashboards"] },
    { title: "Business Process Automation", price: "Starting at ₹30,000", items: ["Email Automation", "Reporting Systems", "Workflow Automation", "API Integrations"] },
    { title: "Customer Portals", price: "Starting at ₹50,000", items: ["Client Login Areas", "Employee Dashboards", "Student Portals", "Vendor Portals"] },
    { title: "Business Websites", price: "Starting at ₹20,000", items: ["Corporate Websites", "Service Websites", "Lead Generation Websites"] },
  ],
  technologies: {
    Backend: ["Python", "Django", "Flask", "FastAPI"],
    Database: ["PostgreSQL"],
    Infrastructure: ["Docker", "Linux", "Git"],
    Frontend: ["React", "TypeScript", "Tailwind CSS"],
  },
  reasons: ["Business-Focused Solutions", "Scalable Architecture", "Clean Maintainable Code", "API Integration Expertise", "Automation Experience", "Secure Backend Development"],
};

export const projectsFallback: Project[] = [
  { id: 1, title: "Inventory Management System", slug: "inventory-management-system", category: "operations", problem: "Businesses lose track of stock and inventory.", outcome: "Live stock visibility, low-stock alerts, and cleaner reporting.", features: ["Product Management", "Inventory Tracking", "Low Stock Alerts", "Reporting Dashboard"], tech_stack: ["Django", "PostgreSQL", "Docker", "React"], metrics: { impact: "18 hrs/week saved" }, is_featured: true, sort_order: 1 },
  { id: 2, title: "CRM Platform", slug: "crm-platform", category: "crm", problem: "Customer information scattered across spreadsheets.", outcome: "Lead ownership, task assignment, and clear customer history.", features: ["Lead Management", "Customer Tracking", "Task Assignment", "Notes and Follow-ups"], tech_stack: ["Django", "React", "PostgreSQL"], metrics: { impact: "42% faster response" }, is_featured: true, sort_order: 2 },
  { id: 3, title: "Appointment Booking Platform", slug: "appointment-booking-platform", category: "booking", problem: "Manual booking causes missed appointments.", outcome: "Self-booking, reminders, and admin scheduling controls.", features: ["Booking Calendar", "Notifications", "Customer Portal", "Admin Dashboard"], tech_stack: ["Django", "React"], metrics: { impact: "60% fewer missed calls" }, is_featured: true, sort_order: 3 },
  { id: 4, title: "Coaching Management System", slug: "coaching-management-system", category: "education", problem: "Institutes need connected student, attendance, and fee records.", outcome: "A single operations system for admin teams.", features: ["Student Management", "Attendance", "Fee Tracking", "Notifications"], tech_stack: ["Django", "PostgreSQL"], metrics: { impact: "Instant reports" }, is_featured: true, sort_order: 4 },
  { id: 5, title: "Real Estate Portal", slug: "real-estate-portal", category: "real_estate", problem: "Listings and buyer leads are difficult to manage manually.", outcome: "Searchable properties and structured lead routing.", features: ["Property Listings", "Search Filters", "Lead Capture", "Agent Dashboard"], tech_stack: ["Django", "React"], metrics: { impact: "35% better lead quality" }, is_featured: true, sort_order: 5 },
  { id: 6, title: "Analytics Dashboard", slug: "analytics-dashboard", category: "analytics", problem: "Owners lack one view of KPIs and bottlenecks.", outcome: "Automated reporting and leadership dashboards.", features: ["KPI Monitoring", "Reports", "Data Visualization"], tech_stack: ["Django", "React", "PostgreSQL"], metrics: { impact: "75% faster reporting" }, is_featured: true, sort_order: 6 },
];

export const testimonialsFallback: Testimonial[] = [
  { id: 1, client_name: "Rohit Mehta", company: "Maven Plastics", role: "Operations Head", quote: "The inventory system gave our team a single source of truth and reduced daily reconciliation work.", result: "18 hours saved every week", rating: 5 },
  { id: 2, client_name: "Priya Nair", company: "BrightPath Coaching", role: "Founder", quote: "Student records, fees, and attendance are finally connected. Admin work is noticeably lighter.", result: "Fee follow-ups became twice as fast", rating: 5 },
  { id: 3, client_name: "Amit Shah", company: "UrbanNest Realty", role: "Managing Partner", quote: "The portal helped our agents focus on serious leads instead of chasing scattered inquiries.", result: "35% improvement in lead quality", rating: 5 },
];

export const blogsFallback: BlogPost[] = [
  "How Small Businesses Can Automate Operations",
  "CRM vs Excel: When Spreadsheets Start Costing Sales",
  "Inventory Management Mistakes That Quietly Reduce Profit",
  "The Business Benefits of Custom Software",
  "When to Build a Web Application for Your Business",
  "Why Django Works Well for Business Applications",
].map((title, index) => ({
  id: index + 1,
  title,
  slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  excerpt: "A practical guide for business owners deciding where software can reduce manual work and improve operational visibility.",
  content: "",
  tags: ["business software", "automation"],
  reading_time: 4 + (index % 3),
  published_at: `2026-0${Math.min(index + 1, 6)}-10`,
}));
