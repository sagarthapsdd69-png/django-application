from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Mark
from .serializers import MarkSerializer

class MarkViewSet(viewsets.ModelViewSet):
    queryset = Mark.objects.all()
    serializer_class = MarkSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        if user.role == 'student':
            return Mark.objects.filter(student__user=user)
        return Mark.objects.all()
