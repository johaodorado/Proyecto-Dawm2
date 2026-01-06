from rest_framework import viewsets, permissions
from rest_framework.exceptions import ValidationError
from .models import Category, Product, ProductVariant
from .serializers import CategorySerializer, ProductSerializer
from .serializers_variants import ProductVariantSerializer

class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all().order_by("name")
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class ProductViewSet(viewsets.ModelViewSet):
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = (
            Product.objects
            .select_related("category")
            .prefetch_related("variants")
            .all()
            
        )
        slug = self.request.query_params.get("category")
        if slug:
            qs = qs.filter(category__slug=slug)
        return qs

class ProductVariantViewSet(viewsets.ModelViewSet):
    queryset = ProductVariant.objects.select_related("product").all()
    serializer_class = ProductVariantSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        qs = super().get_queryset()
        product = self.request.query_params.get("product")

        if product:
            if not str(product).isdigit():
                raise ValidationError({"product": "Debe ser un id numérico"})
            qs = qs.filter(product_id=int(product))

        return qs
