from rest_framework import viewsets

from .models import Testimonial
from .serializers import TestimonialSerializer


class TestimonialViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Testimonial.objects.filter(is_featured=True)
    serializer_class = TestimonialSerializer
    filterset_fields = ["is_featured", "rating"]
    search_fields = ["client_name", "company", "quote", "result"]
    ordering_fields = ["sort_order", "rating"]

