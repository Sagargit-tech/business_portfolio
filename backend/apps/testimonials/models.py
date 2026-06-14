from django.db import models


class Testimonial(models.Model):
    client_name = models.CharField(max_length=120)
    company = models.CharField(max_length=140)
    role = models.CharField(max_length=120)
    quote = models.TextField()
    result = models.CharField(max_length=180)
    rating = models.PositiveSmallIntegerField(default=5)
    is_featured = models.BooleanField(default=True)
    sort_order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ["sort_order", "client_name"]

    def __str__(self) -> str:
        return f"{self.client_name} - {self.company}"

