from django.db import models
from django.contrib.auth.models import User
from django.conf import settings


class Goal(models.Model):
    user        = models.ForeignKey(User, on_delete=models.CASCADE, related_name='goals')
    title       = models.CharField(max_length=200)
    description = models.TextField(blank=True)
    completed   = models.BooleanField(default=False)
    progress    = models.IntegerField(default=0)
    created_at  = models.DateTimeField(auto_now_add=True)
    due_date    = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return self.title


class WaterLog(models.Model):
    user    = models.ForeignKey(User, on_delete=models.CASCADE, related_name='water_logs')
    glasses = models.IntegerField(default=0)
    date    = models.DateField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'date')
        ordering = ['-date']

    def __str__(self):
        return f"{self.user.username} - {self.glasses} glasses - {self.date}"


class WeightLog(models.Model):
    user   = models.ForeignKey(User, on_delete=models.CASCADE, related_name='weight_logs')
    weight = models.FloatField()
    note   = models.CharField(max_length=255, blank=True, default='')
    date   = models.DateField()

    class Meta:
        ordering = ['-date']

    def __str__(self):
        return f"{self.user.username} - {self.weight}kg - {self.date}"


class UserProfile(models.Model):
    user         = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    display_name = models.CharField(max_length=100, blank=True, default='')
    bio          = models.TextField(blank=True, default='')
    age          = models.IntegerField(null=True, blank=True)
    gender       = models.CharField(max_length=20, blank=True, default='')
    height_cm    = models.FloatField(null=True, blank=True)
    goal_weight  = models.FloatField(null=True, blank=True)
    fitness_goal      = models.CharField(max_length=50, blank=True, default='Stay Healthy')
    activity_level    = models.CharField(max_length=50, blank=True, default='Moderately Active')
    water_goal        = models.IntegerField(default=8)
    daily_calorie_goal = models.IntegerField(default=2000)

    def __str__(self):
        return f"{self.user.username} profile"
