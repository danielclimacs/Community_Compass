from django.urls import path, include
from .views.discovery import OrganiserViewSet
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register(r'organisers', OrganiserViewSet, basename='organiser')

urlpatterns = [
    path('', include(router.urls)),
]