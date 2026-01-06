import { useLocalSearchParams, useRouter } from "expo-router"
import { useMemo, useState } from "react"
import { View, Text, Pressable } from "react-native"
import { useProducts } from "@/providers/ProductProvider"
import { useCart } from "@/providers/CartProvider"

export default function ProductDetail() {
  const { id } = useLocalSearchParams()
  const pid = Number(id)
  const { getById } = useProducts()
  const { add } = useCart()
  const router = useRouter()

  const p = getById(pid)
  const [size, setSize] = useState("")

  const variant = useMemo(() => {
    if (!p) return null
    return p.variants.find(v => v.size === size) || null
  }, [p, size])

  if (!p) return <View style={{ padding: 16 }}><Text>No existe.</Text></View>

  function onAdd() {
    if (!size) return
    if (!variant) return
    if (variant.stock <= 0) return

    const res = add(
      {
        product_id: p.id,
        name: p.name,
        price: Number(p.price),
        image_url: p.image_url,
        size,
        maxStock: variant.stock,
      },
      1,
    )
    if (res.ok) router.push("/(app)/cart")
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>{p.name}</Text>
      <Text style={{ opacity: 0.8 }}>${Number(p.price).toFixed(2)}</Text>

      <Text style={{ fontWeight: "700" }}>Talla</Text>
      <View style={{ flexDirection: "row", gap: 10, flexWrap: "wrap" }}>
        {p.variants.map(v => (
          <Pressable
            key={v.id}
            onPress={() => setSize(v.size)}
            style={{
              borderWidth: 1,
              borderRadius: 999,
              paddingVertical: 8,
              paddingHorizontal: 12,
              opacity: v.stock > 0 ? 1 : 0.4,
              backgroundColor: size === v.size ? "#45DCED" : "transparent",
            }}
          >
            <Text>{v.size} ({v.stock})</Text>
          </Pressable>
        ))}
      </View>

      <Pressable onPress={onAdd} style={{ backgroundColor: "#59B7C2", padding: 12, borderRadius: 10 }}>
        <Text style={{ textAlign: "center", fontWeight: "700" }}>Agregar al carrito</Text>
      </Pressable>
    </View>
  )
}
