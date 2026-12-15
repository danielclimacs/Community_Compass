from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    saved_activities = models.ManyToManyField('activities.Activity', related_name='saved_by_users', blank=True)

class Organiser(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='organiser_profile')
    name = models.CharField(max_length=150)
    phone_number = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)

    def __str__(self):
        return self.name
