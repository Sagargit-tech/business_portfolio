from django.contrib import admin

from .models import ContactSubmission


@admin.register(ContactSubmission)
class ContactSubmissionAdmin(admin.ModelAdmin):
    list_display = ("name", "company", "email", "budget_range", "created_at", "is_reviewed")
    list_filter = ("budget_range", "is_reviewed", "created_at")
    search_fields = ("name", "company", "email", "current_challenge")
    readonly_fields = ("ip_address", "user_agent", "created_at")

