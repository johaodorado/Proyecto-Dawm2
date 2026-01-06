from rest_framework import serializers
from django.db import transaction
from .models import Order, OrderItem, Product, ProductVariant


class OrderItemCreateSerializer(serializers.Serializer):
    variant_id = serializers.IntegerField()
    qty = serializers.IntegerField(min_value=1)


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["id", "product", "variant", "size", "qty", "unit_price"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)

    class Meta:
        model = Order
        fields = ["id", "customer_name", "customer_email", "customer_address", "status", "created_at", "items"]
        read_only_fields = ["id", "created_at"]


class OrderCreateSerializer(serializers.Serializer):
    customer_name = serializers.CharField(max_length=120)
    customer_email = serializers.EmailField()
    customer_address = serializers.CharField()
    items = OrderItemCreateSerializer(many=True)

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError("Order must contain at least one item")
        return value

    def create(self, validated_data):
        with transaction.atomic():
            order = Order.objects.create(
                customer_name=validated_data["customer_name"],
                customer_email=validated_data["customer_email"],
                customer_address=validated_data["customer_address"],
            )

            for item_data in validated_data["items"]:
                variant_id = item_data["variant_id"]
                qty = item_data["qty"]

                variant = ProductVariant.objects.select_for_update().get(id=variant_id)
                
                if variant.stock < qty:
                    raise serializers.ValidationError(
                        f"Insufficient stock for {variant.product.name} {variant.size}"
                    )

                variant.stock -= qty
                variant.save()

                OrderItem.objects.create(
                    order=order,
                    product=variant.product,
                    variant=variant,
                    size=variant.size,
                    qty=qty,
                    unit_price=variant.product.price,
                )

            return order
