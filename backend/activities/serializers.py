from rest_framework import serializers
from accounts.models import Organiser
from .models import Activity


class OrganiserSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = Organiser
        fields = ["id", "name", "phone_number", "email"]


class ActivitySerializer(serializers.ModelSerializer):
    organiser = OrganiserSummarySerializer(read_only=True)

    class Meta:
        model = Activity
        fields = [
            "id",
            "title",
            "description",
            "date",
            "location",
            "cost",
            "organiser",
        ]
        read_only_fields = ["id", "organiser"]