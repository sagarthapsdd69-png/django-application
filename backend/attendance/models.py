from django.db import models
from students.models import Student
from teachers.models import Teacher

class Attendance(models.Model):
    STATUS_CHOICES = (
        ('Present', 'Present'),
        ('Absent', 'Absent'),
        ('Late', 'Late'),
    )
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='attendances')
    teacher = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, related_name='marked_attendances')
    status = models.CharField(max_length=20, choices=STATUS_CHOICES)
    date = models.DateField()

    def __str__(self):
        return f"{self.student.user.full_name} - {self.date} - {self.status}"
