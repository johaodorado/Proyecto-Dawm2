import { useState } from "react"
import { View, Text, TextInput, Pressable } from "react-native"
import { useRouter } from "expo-router"
import { useCart } from "@/providers/CartProvider"
import { apiJson } from "@/lib/api"
import { addOrderId } from "@/lib/orderHistory"
import type { Order } from "@/lib/types"

export default function Checkout() {
  const router = useRouter()
  const { items, total, clear } = useCart()

  const [fullName, setFullName] = useState("")
  const [phone, setPhone] = useState("")
  const [address, setAddress] = useState("")
  const [city, setCity] = useState("")
  const [err, setErr] = useState("")
  const [loading, setLoading] = useState(false)

  async function onPay() {
    if (items.length === 0) return
    setErr("")
    setLoading(true)

    try {
      const payload = {
        ship_full_name: fullName,
        ship_phone: phone,
        ship_address: address,
        ship_city: city,
        items: items.map(it => ({
          product_id: it.product_id,
          product_name: it.name,
          size: it.size,
          price: String(it.price),
          qty: it.qty,
        })),
      }

      const data = await apiJson<Order>("/api/orders/", {
        method: "POST",
        body: JSON.stringify(payload),
      })

      await addOrderId(Number(data.id))
      clear()
      router.replace(`/(app)/order/${data.id}`)
    } catch (e: any) {
      setErr(e?.message || "Error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Checkout</Text>
      <Text style={{ opacity: 0.7 }}>Total: ${total.toFixed(2)}</Text>

      <TextInput value={fullName} onChangeText={setFullName} placeholder="Nombre completo"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
      <TextInput value={phone} onChangeText={setPhone} placeholder="Teléfono"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
      <TextInput value={address} onChangeText={setAddress} placeholder="Dirección"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />
      <TextInput value={city} onChangeText={setCity} placeholder="Ciudad"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

      {err ? <Text style={{ color: "red" }}>{err}</Text> : null}

      <Pressable
        onPress={onPay}
        disabled={loading}
        style={{ backgroundColor: "#45DCED", padding: 12, borderRadius: 10, opacity: loading ? 0.6 : 1 }}
      >
        <Text style={{ textAlign: "center", fontWeight: "700" }}>
          {loading ? "Procesando..." : "Confirmar pedido"}
        </Text>
      </Pressable>
    </View>
  )
}
