from rest_framework import viewsets

from .models import Project
from .serializers import ProjectSerializer


class ProjectViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    lookup_field = "slug"
    filterset_fields = ["category", "is_featured"]
    search_fields = ["title", "problem", "outcome", "features", "tech_stack"]
    ordering_fields = ["sort_order", "created_at", "title"]

