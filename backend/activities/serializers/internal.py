from decimal import Decimal
from django.utils import timezone
from rest_framework import serializers
from ..models import Activity


class ActivityManageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = [
            "id",
            "title",
            "description",
            "date",
            "location",
            "organiser",
            "cost",
            "image_url",
            "categories",
        ]
        read_only_fields = ["id", "organiser"]

    def validate_title(self, value):
        cleaned = value.strip()
        if len(cleaned) < 3:
            raise serializers.ValidationError("Title must be at least 3 characters long.")
        return cleaned

    def validate_description(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Description cannot be blank.")
        return cleaned

    def validate_location(self, value):
        cleaned = value.strip()
        if not cleaned:
            raise serializers.ValidationError("Location cannot be blank.")
        return cleaned

    def validate_cost(self, value):
        if value is not None and value < Decimal("0.00"):
            raise serializers.ValidationError("Cost cannot be negative.")
        return value

    def validate_date(self, value):
        if self.instance is None and value < timezone.now():
            raise serializers.ValidationError("Activity date and time cannot be in the past.")
        return value