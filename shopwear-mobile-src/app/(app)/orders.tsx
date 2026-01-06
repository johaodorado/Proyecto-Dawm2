import { useEffect, useState } from "react"
import { View, Text, Pressable } from "react-native"
import { Link } from "expo-router"
import { getOrderIds } from "@/lib/orderHistory"
import { apiJson } from "@/lib/api"
import type { Order } from "@/lib/types"

export default function Orders() {
  const [list, setList] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  async function load() {
    setLoading(true)
    const ids = await getOrderIds()
    const out: Order[] = []
    for (const id of ids) {
      try {
        const o = await apiJson<Order>(`/api/orders/${id}/`)
        out.push(o)
      } catch {}
    }
    setList(out)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Mis pedidos</Text>
      <Pressable onPress={load}><Text style={{ color: "#45DCED" }}>Recargar</Text></Pressable>

      {loading ? <Text>Cargando...</Text> : null}

      {list.map(o => (
        <Link key={o.id} href={`/(app)/order/${o.id}`} asChild>
          <Pressable style={{ borderWidth: 1, borderRadius: 12, padding: 12 }}>
            <Text style={{ fontWeight: "700" }}>Pedido #{o.id}</Text>
            <Text style={{ opacity: 0.7 }}>${Number(o.total || 0).toFixed(2)}</Text>
          </Pressable>
        </Link>
      ))}
    </View>
  )
}
