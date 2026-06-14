from rest_framework import serializers

from .models import ContactSubmission


class ContactSubmissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactSubmission
        fields = ["id", "name", "company", "email", "phone", "current_challenge", "budget_range", "source", "created_at"]
        read_only_fields = ["id", "created_at"]

    def validate_current_challenge(self, value):
        if len(value.strip()) < 20:
            raise serializers.ValidationError("Please describe the business challenge in at least 20 characters.")
        return value

