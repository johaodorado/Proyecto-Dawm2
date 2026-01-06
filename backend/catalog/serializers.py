from rest_framework import serializers
from .models import Category, Product, ProductVariant
from .serializers_variants import ProductVariantSerializer

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ["id", "name", "slug"]

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)

    # Recibe category_id desde el frontend
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source="category",
        write_only=True,
    )

    variants = ProductVariantSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            "id",
            "name",
            "price",
            "image_url",
            "is_active",
            "created_at",
            "category",
            "category_id",
            "variants",
        ]
        read_only_fields = ["id", "created_at"]
