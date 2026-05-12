from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import StudentViewSet, StudentProfileAPI

router = DefaultRouter()
router.register(r'', StudentViewSet)

urlpatterns = [
    path('profile/', StudentProfileAPI.as_view(), name='student_profile'),
    path('', include(router.urls)),
]
