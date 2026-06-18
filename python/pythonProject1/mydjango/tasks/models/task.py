from django.db import models
from django.contrib.auth.models import User
from accounts.models import Team  # משתמשים ב-Team מ-accounts

class Task(models.Model):
    STATUS_CHOICES = [
        ('new', 'חדש'),
        ('in_progress', 'בתהליך'),
        ('completed', 'הושלם')
    ]

    name = models.CharField(max_length=200)
    description = models.TextField()
    due_date = models.DateField()
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='new')
    assigned_to = models.ForeignKey(User, null=True, blank=True, on_delete=models.SET_NULL)
    team = models.ForeignKey(Team, on_delete=models.CASCADE)

    def __str__(self):
        return self.name
