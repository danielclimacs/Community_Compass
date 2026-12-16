from rest_framework import serializers
from ..models import Activity, Category
from accounts.serializers.discovery import OrganiserSerializer


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']
        read_only_fields = ['id']


class ActivitySerializer(serializers.ModelSerializer):
    categories = CategorySerializer(many=True, read_only=True)
    organiser = OrganiserSerializer(read_only=True)

    class Meta:
        model = Activity
        fields = [
            'id',
            'title',
            'description',
            'date',
            'location',
            'organiser',
            'cost',
            'image_url',
            'categories',
        ]
        read_only_fields = ['id']