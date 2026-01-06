import AsyncStorage from "@react-native-async-storage/async-storage"

const KEY = "shopwear:orders"

export async function addOrderId(id: number) {
  const raw = await AsyncStorage.getItem(KEY)
  const list: number[] = raw ? JSON.parse(raw) : []
  const next = [id, ...list.filter(x => x !== id)]
  await AsyncStorage.setItem(KEY, JSON.stringify(next))
}

export async function getOrderIds() {
  const raw = await AsyncStorage.getItem(KEY)
  return raw ? (JSON.parse(raw) as number[]) : []
}
