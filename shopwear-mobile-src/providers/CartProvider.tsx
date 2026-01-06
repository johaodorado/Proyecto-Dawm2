import React, { createContext, useContext, useEffect, useMemo, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"

export type CartItem = {
  key: string
  product_id: number
  name: string
  price: number
  image_url: string
  size: string
  qty: number
  maxStock: number
}

type CartCtx = {
  items: CartItem[]
  total: number
  add: (item: Omit<CartItem, "key" | "qty">, qty?: number) => { ok: boolean; error?: string }
  inc: (key: string) => { ok: boolean; error?: string }
  dec: (key: string) => void
  remove: (key: string) => void
  clear: () => void
}

const KEY = "shopwear:cart"
const Ctx = createContext<CartCtx | null>(null)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  useEffect(() => {
    ;(async () => {
      const raw = await AsyncStorage.getItem(KEY)
      setItems(raw ? JSON.parse(raw) : [])
    })()
  }, [])

  useEffect(() => {
    AsyncStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  const total = useMemo(
    () => items.reduce((acc, it) => acc + Number(it.price) * it.qty, 0),
    [items],
  )

  function add(item: Omit<CartItem, "key" | "qty">, qty = 1) {
    const key = `${item.product_id}:${item.size}`
    const exist = items.find(x => x.key === key)
    const currentQty = exist?.qty ?? 0
    const nextQty = currentQty + qty

    if (nextQty > item.maxStock) return { ok: false, error: "Supera el stock" }

    setItems(prev => {
      if (!exist) return [{ ...item, key, qty }, ...prev]
      return prev.map(x => (x.key === key ? { ...x, qty: nextQty } : x))
    })

    return { ok: true }
  }

  function inc(key: string) {
    const it = items.find(x => x.key === key)
    if (!it) return { ok: false, error: "No existe" }
    if (it.qty + 1 > it.maxStock) return { ok: false, error: "Supera el stock" }
    setItems(prev => prev.map(x => (x.key === key ? { ...x, qty: x.qty + 1 } : x)))
    return { ok: true }
  }

  function dec(key: string) {
    setItems(prev =>
      prev
        .map(x => (x.key === key ? { ...x, qty: Math.max(0, x.qty - 1) } : x))
        .filter(x => x.qty > 0),
    )
  }

  function remove(key: string) {
    setItems(prev => prev.filter(x => x.key !== key))
  }

  function clear() {
    setItems([])
  }

  return <Ctx.Provider value={{ items, total, add, inc, dec, remove, clear }}>{children}</Ctx.Provider>
}

export function useCart() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider")
  return ctx
}
