from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import (
    RegisterAPI,
    LoginAPI,
    VerifyOTPAPI,
    UserProfileAPI,
    UserListAPI,
    MessageListCreateAPI,
    DashboardStatsAPI,
)

urlpatterns = [
    path('register/', RegisterAPI.as_view(), name='register'),
    path('login/', LoginAPI.as_view(), name='login'),
    path('verify-otp/', VerifyOTPAPI.as_view(), name='verify_otp'),
    path('profile/', UserProfileAPI.as_view(), name='profile'),
    path('users/', UserListAPI.as_view(), name='user_list'),
    path('messages/', MessageListCreateAPI.as_view(), name='message_list_create'),
    path('dashboard/', DashboardStatsAPI.as_view(), name='dashboard'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
