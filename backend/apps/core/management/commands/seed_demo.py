from datetime import date

from django.core.management.base import BaseCommand

from apps.blog.models import BlogPost
from apps.projects.models import Project
from apps.testimonials.models import Testimonial


class Command(BaseCommand):
    help = "Seed realistic demo content for the consultancy website."

    def handle(self, *args, **options):
        projects = [
            ("Inventory Management System", "inventory-management-system", "operations", "Manufacturing teams were losing stock visibility across spreadsheets and manual registers.", "Centralized inventory, automated low-stock alerts, and weekly stock reports helped the operations team reduce manual reconciliation.", ["Product Management", "Inventory Tracking", "Low Stock Alerts", "Reporting Dashboard"], ["Django", "PostgreSQL", "Docker", "React"], {"manual_hours_saved": "18 hrs/week", "stock_visibility": "99%"}),
            ("CRM Platform", "crm-platform", "crm", "Sales teams had customer information scattered across Excel sheets, WhatsApp chats, and email threads.", "A unified CRM improved lead ownership, follow-up discipline, and customer history visibility.", ["Lead Management", "Customer Tracking", "Task Assignment", "Notes and Follow-ups"], ["Django", "React", "PostgreSQL"], {"lead_response": "42% faster", "pipeline_clarity": "3x"}),
            ("Appointment Booking Platform", "appointment-booking-platform", "booking", "Clinic staff were spending hours confirming appointments manually and still missing scheduling conflicts.", "The platform introduced self-booking, admin controls, reminders, and a cleaner customer experience.", ["Booking Calendar", "Notifications", "Customer Portal", "Admin Dashboard"], ["Django", "PostgreSQL", "React"], {"missed_calls": "60% lower", "admin_time": "12 hrs/week saved"}),
            ("Coaching Management System", "coaching-management-system", "education", "A coaching institute needed one place to manage students, attendance, fees, and parent communication.", "The institute moved from notebooks to a structured student operations system with fast reporting.", ["Student Management", "Attendance", "Fee Tracking", "Notifications"], ["Django", "PostgreSQL", "Docker"], {"fee_followups": "2x faster", "attendance_reports": "instant"}),
            ("Real Estate Portal", "real-estate-portal", "real_estate", "A real estate agency needed a searchable property catalog and a reliable way to capture buyer intent.", "The portal improved property discovery and routed high-intent leads to agents quickly.", ["Property Listings", "Search Filters", "Lead Capture", "Agent Dashboard"], ["Django", "React", "PostgreSQL"], {"lead_quality": "35% higher", "search_time": "50% lower"}),
            ("Analytics Dashboard", "analytics-dashboard", "analytics", "Business owners lacked a single view of revenue, customer activity, and operational bottlenecks.", "A dashboard consolidated KPIs and automated recurring reports for leadership reviews.", ["KPI Monitoring", "Reports", "Data Visualization"], ["Django", "FastAPI", "React", "PostgreSQL"], {"reporting_time": "75% lower", "decision_cycle": "weekly"}),
        ]
        for index, item in enumerate(projects, start=1):
            title, slug, category, problem, outcome, features, tech_stack, metrics = item
            Project.objects.update_or_create(
                slug=slug,
                defaults={"title": title, "category": category, "problem": problem, "outcome": outcome, "features": features, "tech_stack": tech_stack, "metrics": metrics, "sort_order": index, "is_featured": True},
            )

        testimonials = [
            ("Rohit Mehta", "Maven Plastics", "Operations Head", "The inventory system gave our team a single source of truth. We stopped waiting for end-of-day spreadsheet updates to know what was happening.", "18 hours saved every week"),
            ("Priya Nair", "BrightPath Coaching", "Founder", "Student records, fees, and attendance are finally connected. Our admin team can answer parent questions in minutes now.", "Fee follow-ups became twice as fast"),
            ("Amit Shah", "UrbanNest Realty", "Managing Partner", "The property portal feels like a real business tool, not just a brochure site. It helped our agents focus on serious leads.", "35% improvement in lead quality"),
        ]
        for index, item in enumerate(testimonials, start=1):
            client_name, company, role, quote, result = item
            Testimonial.objects.update_or_create(
                client_name=client_name,
                company=company,
                defaults={"role": role, "quote": quote, "result": result, "rating": 5, "is_featured": True, "sort_order": index},
            )

        posts = [
            ("How Small Businesses Can Automate Operations", "how-small-businesses-can-automate-operations", "Automation is not only for large companies. Small teams can remove repetitive work with focused systems that connect data, alerts, and daily workflows.", ["automation", "operations"]),
            ("CRM vs Excel: When Spreadsheets Start Costing Sales", "crm-vs-excel", "Excel is useful until customer follow-up becomes inconsistent. A CRM creates ownership, reminders, and visibility across the sales process.", ["crm", "sales"]),
            ("Inventory Management Mistakes That Quietly Reduce Profit", "inventory-management-mistakes", "Stock errors, delayed reorder alerts, and manual reconciliation can hide real business costs. Software can surface these issues before they become expensive.", ["inventory", "operations"]),
            ("The Business Benefits of Custom Software", "benefits-of-custom-software", "Custom software works best when your process is valuable enough to deserve a system that fits it, instead of forcing the team around generic tools.", ["custom software", "strategy"]),
            ("When to Build a Web Application for Your Business", "when-to-build-a-web-application", "A web application makes sense when multiple people need secure access to shared data, approvals, dashboards, or recurring workflows.", ["web application", "planning"]),
            ("Why Django Works Well for Business Applications", "django-for-business-applications", "Django is a practical choice for business systems because it combines a mature backend, admin tools, security defaults, and fast API development.", ["django", "backend"]),
        ]
        body = "Business software should start from a clear operational problem. The right system reduces manual effort, improves data visibility, and gives teams a reliable process they can repeat. A focused build with clean database design, secure APIs, and practical dashboards often delivers more value than a large generic platform."
        for index, (title, slug, excerpt, tags) in enumerate(posts):
            BlogPost.objects.update_or_create(
                slug=slug,
                defaults={"title": title, "excerpt": excerpt, "content": body, "tags": tags, "reading_time": 4 + (index % 3), "published_at": date(2026, 1 + index, 10), "is_published": True},
            )

        self.stdout.write(self.style.SUCCESS("Demo content seeded."))

