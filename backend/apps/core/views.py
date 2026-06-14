from django.conf import settings
from django.http import HttpResponse
from rest_framework.response import Response
from rest_framework.views import APIView


class SiteProfileView(APIView):
    def get(self, request):
        return Response({
            "name": "Sagar Kumar Sadana",
            "positioning": "Python & Django Developer helping businesses automate operations, manage customers, and build scalable web applications.",
            "primaryCta": "Get a Free Consultation",
            "secondaryCta": "View Projects",
            "email": "hello@sagarsadana.dev",
            "phone": "+91 98765 43210",
            "services": [
                {"title": "Custom Web Applications", "price": "Starting at ₹75,000", "items": ["CRM Systems", "Inventory Systems", "ERP Modules", "Booking Platforms", "Internal Dashboards"]},
                {"title": "Business Process Automation", "price": "Starting at ₹30,000", "items": ["Email Automation", "Reporting Systems", "Workflow Automation", "API Integrations"]},
                {"title": "Customer Portals", "price": "Starting at ₹50,000", "items": ["Client Login Areas", "Employee Dashboards", "Student Portals", "Vendor Portals"]},
                {"title": "Business Websites", "price": "Starting at ₹20,000", "items": ["Corporate Websites", "Service Websites", "Lead Generation Websites"]},
            ],
            "technologies": {
                "Backend": ["Python", "Django", "Flask", "FastAPI"],
                "Database": ["PostgreSQL"],
                "Infrastructure": ["Docker", "Linux", "Git"],
                "Frontend": ["React", "TypeScript", "Tailwind CSS"],
            },
            "reasons": [
                "Business-Focused Solutions",
                "Scalable Architecture",
                "Clean Maintainable Code",
                "API Integration Expertise",
                "Automation Experience",
                "Secure Backend Development",
            ],
        })


def robots_txt(_request):
    site_url = getattr(settings, "SITE_URL", "http://localhost:5173")
    return HttpResponse(f"User-agent: *\nAllow: /\nSitemap: {site_url}/sitemap.xml\n", content_type="text/plain")


def sitemap_xml(_request):
    site_url = getattr(settings, "SITE_URL", "http://localhost:5173")
    pages = ["", "projects", "services", "about", "blog", "contact"]
    urls = "\n".join(
        f"<url><loc>{site_url.rstrip('/')}/{page}</loc><changefreq>weekly</changefreq><priority>{'1.0' if page == '' else '0.8'}</priority></url>"
        for page in pages
    )
    return HttpResponse(f'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>', content_type="application/xml")
