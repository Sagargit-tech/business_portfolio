from django.db.models import Q
from rest_framework import viewsets

from .models import BlogPost
from .serializers import BlogPostSerializer


class BlogPostViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = BlogPostSerializer
    lookup_field = "slug"
    filterset_fields = ["is_published"]
    search_fields = ["title", "excerpt", "content", "tags"]
    ordering_fields = ["published_at", "title", "reading_time"]

    def get_queryset(self):
        queryset = BlogPost.objects.filter(is_published=True)
        tag = self.request.query_params.get("tag")
        if tag:
            queryset = queryset.filter(Q(tags__contains=[tag]) | Q(tags__icontains=tag))
        return queryset

