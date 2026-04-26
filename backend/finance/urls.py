from rest_framework.routers import DefaultRouter
from .views import TransactionViewSet

router = DefaultRouter()
router.register(r'finance', TransactionViewSet, basename='finance')

urlpatterns = router.urls
