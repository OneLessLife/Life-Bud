from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import RegisterView, GoalViewSet

router = DefaultRouter()
router.register(r'goals', GoalViewSet, basename='goal')

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('', include(router.urls)),
]

from .views import RegisterView, GoalViewSet, WaterLogView

urlpatterns = [
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('water/', WaterLogView.as_view(), name='water'),
    path('', include(router.urls)),
]