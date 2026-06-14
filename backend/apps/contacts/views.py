from rest_framework import generics, status
from rest_framework.response import Response

from .models import ContactSubmission
from .serializers import ContactSubmissionSerializer


class ContactSubmissionCreateView(generics.CreateAPIView):
    queryset = ContactSubmission.objects.all()
    serializer_class = ContactSubmissionSerializer

    def perform_create(self, serializer):
        request = self.request
        forwarded = request.META.get("HTTP_X_FORWARDED_FOR", "")
        ip_address = forwarded.split(",")[0] if forwarded else request.META.get("REMOTE_ADDR")
        serializer.save(ip_address=ip_address, user_agent=request.META.get("HTTP_USER_AGENT", ""))

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        return Response(
            {"message": "Thanks. Your audit request has been received.", "submission": serializer.data},
            status=status.HTTP_201_CREATED,
        )

