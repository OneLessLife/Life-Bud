from django.contrib.auth.models import User
from rest_framework import generics, permissions, viewsets
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Goal, WaterLog, WeightLog, UserProfile
from .serializers import (
    RegisterSerializer, GoalSerializer,
    WaterLogSerializer, WeightLogSerializer, UserProfileSerializer
)
import datetime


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


class WaterLogView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        today = datetime.date.today()
        log, _ = WaterLog.objects.get_or_create(user=request.user, date=today)
        return Response(WaterLogSerializer(log).data)

    def patch(self, request):
        today = datetime.date.today()
        log, _ = WaterLog.objects.get_or_create(user=request.user, date=today)
        glasses = request.data.get('glasses')
        if glasses is not None:
            log.glasses = max(0, min(int(glasses), 20))
            log.save()
        return Response(WaterLogSerializer(log).data)


class WeightLogListView(generics.ListCreateAPIView):
    serializer_class = WeightLogSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return WeightLog.objects.filter(user=self.request.user)[:30]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class UserProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = UserProfileSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        obj, _ = UserProfile.objects.get_or_create(user=self.request.user)
        return obj


class DashboardStatsView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user  = request.user
        today = datetime.date.today()

        goals_total = Goal.objects.filter(user=user).count()
        goals_done  = Goal.objects.filter(user=user, completed=True).count()

        water_log, _ = WaterLog.objects.get_or_create(user=user, date=today)

        weights       = WeightLog.objects.filter(user=user)
        latest_weight = weights.first()
        prev_weight   = weights[1] if weights.count() > 1 else None

        return Response({
            'goals':  {'total': goals_total, 'completed': goals_done},
            'water':  {'glasses': water_log.glasses, 'goal': 8},
            'weight': {
                'current':  latest_weight.weight if latest_weight else None,
                'previous': prev_weight.weight   if prev_weight   else None,
            },
        })