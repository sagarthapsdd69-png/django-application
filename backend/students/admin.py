from django.contrib import admin
from .models import Student

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('user', 'roll_number', 'class_name', 'phone', 'profile_picture')
    list_filter = ('class_name',)
    search_fields = ('user__full_name', 'user__email', 'roll_number')
