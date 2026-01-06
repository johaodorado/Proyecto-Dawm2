import { Slot, useRouter, useSegments } from "expo-router"
import { useEffect } from "react"
import { AuthProvider, useAuth } from "@/providers/AuthProvider"
import { ProductProvider } from "@/providers/ProductProvider"
import { CartProvider } from "@/providers/CartProvider"

function Guard() {
  const { user, loading } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    const inAuth = segments[0] === "(auth)"
    if (!user && !inAuth) router.replace("/(auth)/login")
    if (user && inAuth) router.replace("/(app)")
  }, [user, loading, segments.join("/")])

  return <Slot />
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <Guard />
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  )
}
