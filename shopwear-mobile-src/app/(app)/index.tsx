import { FlatList, View, Text, Pressable } from "react-native"
import { Link } from "expo-router"
import { useProducts } from "@/providers/ProductProvider"

export default function Shop() {
  const { products, loading, reload } = useProducts()

  if (loading) {
    return <View style={{ padding: 16 }}><Text>Cargando...</Text></View>
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 16, flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Productos</Text>
        <Link href="/(app)/cart">Carrito</Link>
      </View>

      <Pressable onPress={reload} style={{ paddingHorizontal: 16, paddingBottom: 10 }}>
        <Text style={{ color: "#45DCED" }}>Recargar</Text>
      </Pressable>

      <FlatList
        data={products.filter(p => p.is_active)}
        keyExtractor={p => String(p.id)}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <Link href={`/(app)/product/${item.id}`} asChild>
            <Pressable style={{ borderWidth: 1, borderRadius: 12, padding: 12 }}>
              <Text style={{ fontWeight: "700" }}>{item.name}</Text>
              <Text style={{ opacity: 0.8 }}>${Number(item.price).toFixed(2)}</Text>
              <Text style={{ fontSize: 12, opacity: 0.7 }}>Tallas: {item.variants.map(v => v.size).join(", ") || "N/A"}</Text>
            </Pressable>
          </Link>
        )}
      />
    </View>
  )
}
