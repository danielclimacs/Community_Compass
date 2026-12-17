from datetime import timedelta
from decimal import Decimal

from django.test import TestCase
from django.utils import timezone
from rest_framework.test import APIClient

from accounts.models import Organiser, User
from .models import Activity, Category


class ActivityApiTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(username="organiser", password="test-password")
        self.organiser = Organiser.objects.create(
            user=self.user,
            name="Community Centre",
            email="contact@example.test",
            phone_number="12345",
        )
        self.future_activity = Activity.objects.create(
            title="Future activity",
            description="A future activity.",
            date=timezone.now() + timedelta(days=2),
            location="Linz",
            organiser=self.organiser,
            cost=Decimal("0.00"),
        )

    def test_category_endpoint_is_registered(self):
        Category.objects.create(name="Arts")

        response = self.client.get("/api/categories/")

        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data[0]["name"], "Arts")

    def test_public_activity_list_excludes_past_but_organisers_can_manage_it(self):
        past_activity = Activity.objects.create(
            title="Past activity",
            description="An activity that has passed.",
            date=timezone.now() - timedelta(days=2),
            location="Linz",
            organiser=self.organiser,
        )

        public_response = self.client.get("/api/activities/")
        self.assertEqual(public_response.status_code, 200)
        self.assertEqual(
            [item["id"] for item in public_response.data],
            [self.future_activity.id],
        )

        self.client.force_authenticate(user=self.user)
        organiser_response = self.client.get("/api/activities/?mine=true")
        self.assertEqual(organiser_response.status_code, 200)
        self.assertEqual(
            {item["id"] for item in organiser_response.data},
            {self.future_activity.id, past_activity.id},
        )

        update_response = self.client.patch(
            f"/api/activities/{past_activity.id}/",
            {"title": "Updated past activity"},
            format="json",
        )
        self.assertEqual(update_response.status_code, 200)
        self.assertEqual(update_response.data["title"], "Updated past activity")

    def test_free_filter_excludes_unspecified_cost(self):
        unspecified_activity = Activity.objects.create(
            title="Unspecified cost activity",
            description="Cost is not specified.",
            date=timezone.now() + timedelta(days=3),
            location="Linz",
            organiser=self.organiser,
            cost=None,
        )

        response = self.client.get("/api/activities/?cost=free")

        self.assertEqual(response.status_code, 200)
        self.assertEqual([item["id"] for item in response.data], [self.future_activity.id])
        self.assertNotIn(unspecified_activity.id, [item["id"] for item in response.data])

        max_cost_response = self.client.get("/api/activities/?max_cost=0")
        self.assertEqual(max_cost_response.status_code, 200)
        self.assertEqual(
            [item["id"] for item in max_cost_response.data],
            [self.future_activity.id],
        )

    def test_activity_response_does_not_expose_organiser_user_reference(self):
        response = self.client.get(f"/api/activities/{self.future_activity.id}/")

        self.assertEqual(response.status_code, 200)
        self.assertNotIn("user", response.data["organiser"])

    def test_staff_without_organiser_profile_cannot_create_activity(self):
        staff_user = User.objects.create_user(
            username="staff",
            password="test-password",
            is_staff=True,
        )
        self.client.force_authenticate(user=staff_user)

        response = self.client.post(
            "/api/activities/",
            {
                "title": "New activity",
                "description": "A new activity.",
                "date": (timezone.now() + timedelta(days=4)).isoformat(),
                "location": "Linz",
                "cost": "0.00",
            },
            format="json",
        )

        self.assertEqual(response.status_code, 403)
        self.assertIn("organiser profile", response.data["detail"].lower())
