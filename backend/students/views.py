from rest_framework import generics, viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Student
from .serializers import StudentSerializer

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all()
    serializer_class = StudentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        # Admin can see all, teacher can see all, student can see own
        user = self.request.user
        if user.role in ['admin', 'teacher']:
            return Student.objects.all()
        return Student.objects.filter(user=user)

class StudentProfileAPI(generics.RetrieveAPIView):
    permission_classes = [IsAuthenticated]
    serializer_class = StudentSerializer

    def get_object(self):
        try:
            return Student.objects.get(user=self.request.user)
        except Student.DoesNotExist:
            # Create profile if it doesn't exist
            return Student.objects.create(user=self.request.user, class_name='', roll_number='')
