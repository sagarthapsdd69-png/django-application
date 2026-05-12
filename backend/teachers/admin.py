from django.contrib import admin
from .models import Teacher

@admin.register(Teacher)
class TeacherAdmin(admin.ModelAdmin):
    list_display = ('user', 'subject', 'qualification', 'phone')
    list_filter = ('subject',)
    search_fields = ('user__full_name', 'user__email', 'subject')
