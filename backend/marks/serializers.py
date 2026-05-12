from rest_framework import serializers
from .models import Mark

class MarkSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.user.full_name', read_only=True)
    teacher_name = serializers.CharField(source='teacher.user.full_name', read_only=True)

    class Meta:
        model = Mark
        fields = ('id', 'student', 'student_name', 'teacher', 'teacher_name', 'subject', 'marks')
