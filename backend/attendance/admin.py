from django.contrib import admin
from .models import Attendance

@admin.register(Attendance)
class AttendanceAdmin(admin.ModelAdmin):
    list_display = ('student', 'date', 'status', 'teacher')
    list_filter = ('status', 'date')
    search_fields = ('student__user__full_name', 'teacher__user__full_name')
    date_hierarchy = 'date'
