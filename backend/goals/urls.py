from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
from .views import (
    RegisterView, GoalViewSet,
    WaterLogView, WeightLogListView,
    UserProfileView, DashboardStatsView,
)

router = DefaultRouter()
router.register(r'goals', GoalViewSet, basename='goal')

urlpatterns = [
    # Auth
    path('auth/register/', RegisterView.as_view()),
    path('auth/login/',    TokenObtainPairView.as_view()),
    path('auth/refresh/',  TokenRefreshView.as_view()),

    # Features
    path('water/',   WaterLogView.as_view()),
    path('weight/',  WeightLogListView.as_view()),
    path('profile/', UserProfileView.as_view()),
    path('stats/',   DashboardStatsView.as_view()),

    # Goals CRUD
    path('', include(router.urls)),
]