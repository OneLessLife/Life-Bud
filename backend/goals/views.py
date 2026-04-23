from rest_framework import generics, viewsets, permissions
from rest_framework.response import Response
from django.contrib.auth.models import User
from .models import Goal
from .serializers import RegisterSerializer, GoalSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class GoalViewSet(viewsets.ModelViewSet):
    serializer_class = GoalSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Goal.objects.filter(user=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

from .models import Goal, WaterLog
from .serializers import RegisterSerializer, GoalSerializer, WaterLogSerializer
from django.utils import timezone

class WaterLogView(generics.RetrieveUpdateAPIView):
    serializer_class = WaterLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        obj, _ = WaterLog.objects.get_or_create(
            user=self.request.user,
            date=timezone.now().date()
        )
        return obj

    def patch(self, request, *args, **kwargs):
        obj = self.get_object()
        glasses = request.data.get('glasses', obj.glasses)
        obj.glasses = max(0, min(int(glasses), obj.goal))
        obj.save()
        return Response(WaterLogSerializer(obj).data)