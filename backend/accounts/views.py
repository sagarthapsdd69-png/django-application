import random
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.db.models import Q
from django.core.mail import send_mail
from django.conf import settings
from .models import User, Message
from students.models import Student
from teachers.models import Teacher
from attendance.models import Attendance
from marks.models import Mark
from .serializers import RegisterSerializer, LoginSerializer, OTPSerializer, UserSerializer, MessageSerializer

def generate_otp():
    return str(random.randint(100000, 999999))

class RegisterAPI(generics.GenericAPIView):
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        
        # Create profile based on role
        if user.role == 'student':
            Student.objects.create(user=user, class_name='', roll_number='')
        elif user.role == 'teacher':
            Teacher.objects.create(user=user, subject='', qualification='')
        
        return Response({
            "user": UserSerializer(user, context=self.get_serializer_context()).data,
            "message": "User created successfully. You can now login."
        }, status=status.HTTP_201_CREATED)

class LoginAPI(generics.GenericAPIView):
    serializer_class = LoginSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.validated_data
        
        # Generate OTP
        otp = generate_otp()
        user.otp_code = otp
        user.save()

        # Send OTP via email
        subject = 'Your Login OTP - School Management System'
        message = f'Your OTP code is {otp}. It is valid for this login attempt.'
        email_from = settings.DEFAULT_FROM_EMAIL if hasattr(settings, 'DEFAULT_FROM_EMAIL') else 'admin@school.com'
        recipient_list = [user.email]
        
        try:
            send_mail(subject, message, email_from, recipient_list)
        except Exception as e:
            print("Email sending failed:", e)
        
        return Response({
            "email": user.email,
            "message": "OTP sent to your email. Please verify to complete login."
        })

class VerifyOTPAPI(generics.GenericAPIView):
    serializer_class = OTPSerializer
    permission_classes = [AllowAny]

    def post(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        email = serializer.validated_data['email'].lower().strip()
        otp_code = serializer.validated_data['otp_code'].strip()
        
        try:
            user = User.objects.get(email__iexact=email)
        except User.DoesNotExist:
            return Response({"error": "User not found."}, status=status.HTTP_404_NOT_FOUND)
            
        print(f"DEBUG: Submitted OTP: '{otp_code}', Stored OTP: '{user.otp_code}'")
            
        if user.otp_code == otp_code:
            user.is_verified = True
            user.otp_code = '' # Clear OTP after success
            user.save()
            
            refresh = RefreshToken.for_user(user)
            return Response({
                "refresh": str(refresh),
                "access": str(refresh.access_token),
                "user": UserSerializer(user, context=self.get_serializer_context()).data
            })
        
        return Response({"error": "Invalid OTP code."}, status=status.HTTP_400_BAD_REQUEST)

class UserProfileAPI(generics.RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UserSerializer

    def get_object(self):
        return self.request.user

class UserListAPI(generics.ListAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UserSerializer

    def get_queryset(self):
        return User.objects.exclude(id=self.request.user.id)

class MessageListCreateAPI(generics.ListCreateAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = MessageSerializer

    def get_queryset(self):
        recipient_id = self.request.query_params.get('recipient_id')
        queryset = Message.objects.filter(
            Q(sender=self.request.user) | Q(recipient=self.request.user)
        )
        if recipient_id:
            queryset = queryset.filter(
                Q(sender=self.request.user, recipient_id=recipient_id) |
                Q(sender_id=recipient_id, recipient=self.request.user)
            )
        return queryset.order_by('timestamp')

    def perform_create(self, serializer):
        serializer.save(sender=self.request.user)

class DashboardStatsAPI(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        stats = {}
        
        if user.role == 'admin':
            stats = {
                'total_students': Student.objects.count(),
                'total_teachers': Teacher.objects.count(),
                'total_attendance_records': Attendance.objects.count(),
                'total_marks_records': Mark.objects.count()
            }
        elif user.role == 'teacher':
            try:
                teacher = user.teacher_profile
                stats = {
                    'my_students': Student.objects.count(), # simplified
                    'attendance_marked': Attendance.objects.filter(teacher=teacher).count(),
                    'marks_given': Mark.objects.filter(teacher=teacher).count()
                }
            except Teacher.DoesNotExist:
                stats = {}
        elif user.role == 'student':
            try:
                student = user.student_profile
                stats = {
                    'my_attendance': Attendance.objects.filter(student=student).count(),
                    'my_marks': Mark.objects.filter(student=student).count()
                }
            except Student.DoesNotExist:
                stats = {}
                
        return Response(stats)
