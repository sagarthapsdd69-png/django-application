from django.db import models
from accounts.models import User

class Student(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='student_profile')
    class_name = models.CharField(max_length=50)
    roll_number = models.CharField(max_length=20)
    address = models.TextField(blank=True)
    phone = models.CharField(max_length=15, blank=True)
    profile_picture = models.ImageField(upload_to='student_profiles/', blank=True, null=True)

    def __str__(self):
        return f"{self.user.full_name} - {self.class_name}"
