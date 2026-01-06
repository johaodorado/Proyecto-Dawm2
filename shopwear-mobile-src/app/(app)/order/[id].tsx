import { useLocalSearchParams, Link } from "expo-router"
import { useEffect, useState } from "react"
import { View, Text } from "react-native"
import { apiJson } from "@/lib/api"
import type { Order, OrderItem } from "@/lib/types"

export default function OrderPage() {
  const { id } = useLocalSearchParams()
  const [order, setOrder] = useState<Order | null>(null)
  const [err, setErr] = useState("")

  useEffect(() => {
    ;(async () => {
      try {
        const data = await apiJson<Order>(`/api/orders/${id}/`)
        setOrder(data)
      } catch (e: any) {
        setErr(e?.message || "Error")
      }
    })()
  }, [id])

  if (err) return <View style={{ padding: 16 }}><Text>{err}</Text></View>
  if (!order) return <View style={{ padding: 16 }}><Text>Cargando...</Text></View>

  const list: OrderItem[] = (order.items_detail as any) || (order.items as any) || []
  const total = Number(order.total || 0)

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Pedido confirmado</Text>
      <Text style={{ opacity: 0.7 }}>ID: {order.id}</Text>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 4 }}>
        <Text style={{ fontWeight: "700" }}>Envío</Text>
        <Text>{order.ship_full_name}</Text>
        <Text>{order.ship_phone}</Text>
        <Text>{order.ship_address}</Text>
        <Text>{order.ship_city}</Text>
      </View>

      <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
        <Text style={{ fontWeight: "700" }}>Productos</Text>
        {list.map((it, idx) => (
          <View key={idx} style={{ flexDirection: "row", justifyContent: "space-between" }}>
            <Text style={{ opacity: 0.8 }}>{it.product_name} {it.size} x {it.qty}</Text>
            <Text>${(Number(it.price) * it.qty).toFixed(2)}</Text>
          </View>
        ))}
        <View style={{ marginTop: 10, flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ opacity: 0.8 }}>Total</Text>
          <Text style={{ fontSize: 18, fontWeight: "700" }}>${total.toFixed(2)}</Text>
        </View>
      </View>

      <Link href="/(app)" style={{ color: "#45DCED" }}>Seguir comprando</Link>
    </View>
  )
}
