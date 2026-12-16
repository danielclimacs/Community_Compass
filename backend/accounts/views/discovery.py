from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from ..models import Organiser
from ..serializers.discovery import OrganiserSerializer

class OrganiserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Organiser.objects.all()
    serializer_class = OrganiserSerializer
    permission_classes = [AllowAny]