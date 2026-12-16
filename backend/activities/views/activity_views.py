from datetime import datetime, timedelta
from decimal import Decimal, InvalidOperation

from django.db.models import Q
from django.utils import timezone
from rest_framework import viewsets
from rest_framework.exceptions import ValidationError

from ..models import Activity
from ..permissions import IsOrganiserOwnerOrReadOnly
from ..serializers.discovery import ActivitySerializer
from ..serializers.internal import ActivityManageSerializer


class ActivityViewSet(viewsets.ModelViewSet):
    permission_classes = [IsOrganiserOwnerOrReadOnly]

    def get_serializer_class(self):
        if self.action in ("list", "retrieve"):
            return ActivitySerializer
        return ActivityManageSerializer

    def get_queryset(self):
        queryset = (
            Activity.objects.select_related("organiser")
            .prefetch_related("categories")
            .order_by("date")
        )
        params = self.request.query_params

        # keyword search
        search = params.get("search", "").strip()
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search)
                | Q(description__icontains=search)
                | Q(location__icontains=search)
            )

        # location filter
        location = params.get("location", "").strip()
        if location:
            queryset = queryset.filter(location__icontains=location)

        # date presets (?date=today or ?date=this_week)
        date_preset = params.get("date", "").strip().lower()
        today = timezone.localdate()
        if date_preset == "today":
            queryset = queryset.filter(date__date=today)
        elif date_preset == "this_week":
            start_of_week = today - timedelta(days=today.weekday())
            end_of_week = start_of_week + timedelta(days=6)
            queryset = queryset.filter(date__date__range=[start_of_week, end_of_week])

        # custom date range (?date_from=YYYY-MM-DD & ?date_to=YYYY-MM-DD)
        date_from = params.get("date_from", "").strip()
        if date_from:
            parsed_from = self._parse_date(date_from, "date_from")
            queryset = queryset.filter(date__date__gte=parsed_from)

        date_to = params.get("date_to", "").strip()
        if date_to:
            parsed_to = self._parse_date(date_to, "date_to")
            queryset = queryset.filter(date__date__lte=parsed_to)

        # cost filter (?cost=free or ?free_only=true, + ?max_cost=10)
        cost_param = params.get("cost", "").strip().lower()
        free_only = params.get("free_only", "").strip().lower() in ("true", "1", "yes")
        if cost_param == "free" or free_only:
            queryset = queryset.filter(Q(cost=0) | Q(cost__isnull=True))

        max_cost = params.get("max_cost", "").strip()
        if max_cost:
            try:
                max_cost_val = Decimal(max_cost)
                queryset = queryset.filter(Q(cost__lte=max_cost_val) | Q(cost__isnull=True))
            except InvalidOperation:
                raise ValidationError({"max_cost": "Must be a valid number."})

        # organiser dashboard filter (?mine=true)
        mine = params.get("mine", "").strip().lower() in ("true", "1", "yes")
        if mine:
            if self.request.user.is_authenticated and hasattr(self.request.user, "organiser_profile"):
                queryset = queryset.filter(organiser=self.request.user.organiser_profile)
            else:
                queryset = queryset.none()

        return queryset

    def perform_create(self, serializer):
        serializer.save(organiser=self.request.user.organiser_profile)

    @staticmethod
    def _parse_date(value: str, param_name: str):
        try:
            return datetime.strptime(value, "%Y-%m-%d").date()
        except ValueError:
            raise ValidationError({param_name: "Invalid date format. Use YYYY-MM-DD."})