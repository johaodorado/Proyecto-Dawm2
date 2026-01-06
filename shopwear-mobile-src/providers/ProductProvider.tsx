import React, { createContext, useContext, useEffect, useState } from "react"
import { apiJson } from "@/lib/api"
import type { Product } from "@/lib/types"

type ProductCtx = {
  products: Product[]
  loading: boolean
  reload: () => Promise<void>
  getById: (id: number) => Product | undefined
}

const Ctx = createContext<ProductCtx | null>(null)

function normalizeProduct(p: any): Product {
  return {
    id: Number(p?.id ?? 0),
    name: String(p?.name ?? ""),
    price: Number(p?.price ?? 0),
    image_url: String(p?.image_url ?? ""),
    is_active: Boolean(p?.is_active ?? true),
    category: p?.category ?? { id: 0, name: "", slug: "" },
    variants: Array.isArray(p?.variants)
      ? p.variants.map((v: any) => ({
          id: Number(v?.id ?? 0),
          size: String(v?.size ?? ""),
          stock: Number(v?.stock ?? 0),
        }))
      : [],
  }
}

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  async function reload() {
    setLoading(true)
    try {
      const data = await apiJson<any[]>("/api/products/")
      setProducts(Array.isArray(data) ? data.map(normalizeProduct) : [])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    reload()
  }, [])

  function getById(id: number) {
    return products.find(p => p.id === id)
  }

  return <Ctx.Provider value={{ products, loading, reload, getById }}>{children}</Ctx.Provider>
}

export function useProducts() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useProducts debe usarse dentro de ProductProvider")
  return ctx
}
