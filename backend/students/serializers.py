from rest_framework import serializers
from .models import Student
from accounts.serializers import UserSerializer

class StudentSerializer(serializers.ModelSerializer):
    user_details = UserSerializer(source='user', read_only=True)

    class Meta:
        model = Student
        fields = ('id', 'user', 'user_details', 'class_name', 'roll_number', 'address', 'phone', 'profile_picture')
