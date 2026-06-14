from django.db import models


class ContactSubmission(models.Model):
    class BudgetRange(models.TextChoices):
        SMALL = "20000_50000", "₹20,000 - ₹50,000"
        MEDIUM = "50000_100000", "₹50,000 - ₹1,00,000"
        LARGE = "100000_300000", "₹1,00,000 - ₹3,00,000"
        ENTERPRISE = "300000_plus", "₹3,00,000+"
        DISCUSS = "discuss", "Need guidance"

    name = models.CharField(max_length=120)
    company = models.CharField(max_length=140, blank=True)
    email = models.EmailField()
    phone = models.CharField(max_length=30, blank=True)
    current_challenge = models.TextField()
    budget_range = models.CharField(max_length=30, choices=BudgetRange.choices)
    source = models.CharField(max_length=120, blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    is_reviewed = models.BooleanField(default=False)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.name} - {self.email}"

