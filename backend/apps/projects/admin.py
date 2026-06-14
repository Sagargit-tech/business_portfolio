from django.contrib import admin

from .models import Project


@admin.register(Project)
class ProjectAdmin(admin.ModelAdmin):
    list_display = ("title", "category", "is_featured", "sort_order")
    list_filter = ("category", "is_featured")
    search_fields = ("title", "problem", "outcome")
    prepopulated_fields = {"slug": ("title",)}

