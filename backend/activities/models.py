from django.db import models
from django.conf import settings

class Activity(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    date = models.DateTimeField()
    location = models.CharField(max_length=200)
    organiser = models.ForeignKey('accounts.Organiser', on_delete=models.CASCADE, related_name='activities')
    cost = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    image_url = models.URLField(blank=True, null=True)
    categories = models.ManyToManyField('Category', related_name='activities', blank=True)

    def __str__(self):
        return self.title

class Category(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name