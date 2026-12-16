from rest_framework import serializers
from ..models import Organiser

class OrganiserSerializer(serializers.ModelSerializer):
    class Meta:
        model = Organiser
        fields = ['id', 'user', 'name', 'email', 'phone_number', ]
        read_only_fields = ['id']