from django.db import models


class Project(models.Model):
    class Category(models.TextChoices):
        OPERATIONS = "operations", "Operations"
        CRM = "crm", "CRM"
        BOOKING = "booking", "Booking"
        EDUCATION = "education", "Education"
        REAL_ESTATE = "real_estate", "Real Estate"
        ANALYTICS = "analytics", "Analytics"

    title = models.CharField(max_length=160, unique=True)
    slug = models.SlugField(max_length=180, unique=True)
    category = models.CharField(max_length=40, choices=Category.choices)
    problem = models.TextField()
    outcome = models.TextField()
    features = models.JSONField(default=list)
    tech_stack = models.JSONField(default=list)
    metrics = models.JSONField(default=dict)
    is_featured = models.BooleanField(default=True)
    sort_order = models.PositiveIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["sort_order", "title"]

    def __str__(self) -> str:
        return self.title

