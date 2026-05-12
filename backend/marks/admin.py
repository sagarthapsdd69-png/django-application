from django.contrib import admin
from .models import Mark

@admin.register(Mark)
class MarkAdmin(admin.ModelAdmin):
    list_display = ('student', 'subject', 'marks', 'teacher')
    list_filter = ('subject',)
    search_fields = ('student__user__full_name', 'subject')
