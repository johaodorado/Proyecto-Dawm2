export type Category = { id: number; name: string; slug: string }
export type Variant = { id: number; size: string; stock: number }

export type Product = {
  id: number
  name: string
  price: number
  image_url: string
  is_active: boolean
  category: Category
  variants: Variant[]
}

export type OrderItem = {
  product_id: number
  product_name: string
  size: string
  price: number | string
  qty: number
}

export type Order = {
  id: number
  total: number | string
  created_at?: string
  ship_full_name: string
  ship_phone: string
  ship_address: string
  ship_city: string
  items?: OrderItem[]
  items_detail?: OrderItem[]
}
