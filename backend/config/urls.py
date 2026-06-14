from django.contrib import admin
from django.urls import include, path

from apps.core.views import robots_txt, sitemap_xml

urlpatterns = [
    path("admin/", admin.site.urls),
    path("api/", include("apps.core.urls")),
    path("api/projects/", include("apps.projects.urls")),
    path("api/blogs/", include("apps.blog.urls")),
    path("api/testimonials/", include("apps.testimonials.urls")),
    path("api/contact/", include("apps.contacts.urls")),
    path("sitemap.xml", sitemap_xml, name="sitemap"),
    path("robots.txt", robots_txt, name="robots"),
]

