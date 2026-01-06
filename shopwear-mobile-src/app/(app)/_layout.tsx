import { Stack } from "expo-router"

export default function AppLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Shop" }} />
      <Stack.Screen name="product/[id]" options={{ title: "Producto" }} />
      <Stack.Screen name="cart" options={{ title: "Carrito" }} />
      <Stack.Screen name="checkout" options={{ title: "Checkout" }} />
      <Stack.Screen name="order/[id]" options={{ title: "Pedido" }} />
      <Stack.Screen name="orders" options={{ title: "Mis pedidos" }} />
    </Stack>
  )
}
