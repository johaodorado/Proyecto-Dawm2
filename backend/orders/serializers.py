from decimal import Decimal
from django.db import transaction
from rest_framework import serializers

from catalog.models import ProductVariant
from .models import Order, OrderItem


class OrderItemWriteSerializer(serializers.Serializer):
    product_id = serializers.IntegerField()
    product_name = serializers.CharField(max_length=140)
    size = serializers.CharField(max_length=20)
    price = serializers.DecimalField(max_digits=10, decimal_places=2)
    qty = serializers.IntegerField(min_value=1)


class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = ["id", "product_id", "product_name", "size", "price", "qty"]


class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemWriteSerializer(many=True, write_only=True)
    items_detail = OrderItemSerializer(source="items", many=True, read_only=True)

    class Meta:
        model = Order
        fields = [
            "id",
            "status",
            "total",
            "created_at",
            "ship_full_name",
            "ship_phone",
            "ship_address",
            "ship_city",
            "items",
            "items_detail",
        ]
        read_only_fields = ["id", "status", "total", "created_at"]

    def create(self, validated_data):
        items_data = validated_data.pop("items", [])
        user = validated_data.pop("user", None)

        with transaction.atomic():
            order = Order.objects.create(user=user, total=0, **validated_data)
            total = Decimal("0")

            for it in items_data:
                qty = int(it["qty"])
                price = it["price"]
                total += price * qty

                variant = (
                    ProductVariant.objects.select_for_update()
                    .filter(product_id=it["product_id"], size=it["size"])
                    .first()
                )
                if not variant:
                    raise serializers.ValidationError(
                        {"items": [f"Variante no existe: {it['product_id']} {it['size']}"]}
                    )
                if variant.stock < qty:
                    raise serializers.ValidationError(
                        {"items": [f"Stock insuficiente: {it['product_name']} {it['size']}"]}
                    )

                variant.stock -= qty
                variant.save()

                OrderItem.objects.create(
                    order=order,
                    product_id=it["product_id"],
                    product_name=it["product_name"],
                    size=it["size"],
                    price=price,
                    qty=qty,
                )

            order.total = total
            order.save()
            return order
