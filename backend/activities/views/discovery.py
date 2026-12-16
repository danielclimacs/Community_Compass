from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from ..models import Activity
from ..serializers.discovery import ActivitySerializer

class ActivityViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Activity.objects.all()
    serializer_class = ActivitySerializer
    permission_classes = [AllowAny]