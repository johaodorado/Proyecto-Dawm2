import { View, Text, Pressable, FlatList } from "react-native"
import { Link } from "expo-router"
import { useCart } from "@/providers/CartProvider"

export default function Cart() {
  const { items, total, inc, dec, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <View style={{ padding: 16, gap: 10 }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Carrito</Text>
        <Text style={{ opacity: 0.7 }}>Vacío.</Text>
        <Link href="/(app)">Ir a shop</Link>
      </View>
    )
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={{ padding: 16, flexDirection: "row", justifyContent: "space-between" }}>
        <Text style={{ fontSize: 22, fontWeight: "700" }}>Carrito</Text>
        <Pressable onPress={clear}><Text style={{ color: "#45DCED" }}>Vaciar</Text></Pressable>
      </View>

      <FlatList
        data={items}
        keyExtractor={x => x.key}
        contentContainerStyle={{ padding: 16, gap: 12 }}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, borderRadius: 12, padding: 12, gap: 8 }}>
            <Text style={{ fontWeight: "700" }}>{item.name}</Text>
            <Text style={{ opacity: 0.7 }}>Talla {item.size}</Text>
            <Text style={{ opacity: 0.7 }}>Stock {item.maxStock}</Text>

            <View style={{ flexDirection: "row", gap: 12, alignItems: "center" }}>
              <Pressable onPress={() => dec(item.key)} style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}>
                <Text>-</Text>
              </Pressable>
              <Text style={{ width: 30, textAlign: "center" }}>{item.qty}</Text>
              <Pressable
                onPress={() => {
                  const r = inc(item.key)
                  if (!r.ok) return
                }}
                style={{ borderWidth: 1, borderRadius: 8, padding: 8 }}
              >
                <Text>+</Text>
              </Pressable>

              <Pressable onPress={() => remove(item.key)} style={{ marginLeft: "auto" }}>
                <Text style={{ color: "#45DCED" }}>Quitar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <View style={{ padding: 16, borderTopWidth: 1, gap: 10 }}>
        <Text style={{ fontSize: 18, fontWeight: "700" }}>Total: ${total.toFixed(2)}</Text>
        <Link href="/(app)/checkout">Ir a checkout</Link>
      </View>
    </View>
  )
}
