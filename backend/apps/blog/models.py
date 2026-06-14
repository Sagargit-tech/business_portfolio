from django.db import models


class BlogPost(models.Model):
    title = models.CharField(max_length=180, unique=True)
    slug = models.SlugField(max_length=200, unique=True)
    excerpt = models.TextField()
    content = models.TextField()
    tags = models.JSONField(default=list)
    reading_time = models.PositiveIntegerField(default=5)
    published_at = models.DateField()
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ["-published_at"]

    def __str__(self) -> str:
        return self.title

