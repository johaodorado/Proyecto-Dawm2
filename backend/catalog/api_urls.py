from rest_framework.routers import DefaultRouter
from .views import CategoryViewSet, ProductViewSet, ProductVariantViewSet
from orders.views import OrderViewSet

router = DefaultRouter()
router.register("categories", CategoryViewSet, basename="categories")
router.register("products", ProductViewSet, basename="products")
router.register("variants", ProductVariantViewSet, basename="variants")
router.register("orders", OrderViewSet, basename="orders")

urlpatterns = router.urls
