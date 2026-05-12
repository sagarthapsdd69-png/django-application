from django.db import models
from students.models import Student
from teachers.models import Teacher

class Mark(models.Model):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name='marks')
    teacher = models.ForeignKey(Teacher, on_delete=models.SET_NULL, null=True, related_name='given_marks')
    subject = models.CharField(max_length=100)
    marks = models.DecimalField(max_digits=5, decimal_places=2)

    def __str__(self):
        return f"{self.student.user.full_name} - {self.subject} - {self.marks}"
