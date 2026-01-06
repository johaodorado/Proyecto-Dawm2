import React, { createContext, useContext, useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"

type User = { email: string }
type AuthCtx = {
  user: User | null
  loading: boolean
  signIn: (email: string, pass: string) => Promise<void>
  signOut: () => Promise<void>
}

const Ctx = createContext<AuthCtx | null>(null)
const KEY = "shopwear:user"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ;(async () => {
      const raw = await AsyncStorage.getItem(KEY)
      setUser(raw ? JSON.parse(raw) : null)
      setLoading(false)
    })()
  }, [])

  async function signIn(email: string, pass: string) {
    if (email !== "admin@shopwear.com" || pass !== "1234") {
      throw new Error("Credenciales incorrectas")
    }
    const u = { email }
    setUser(u)
    await AsyncStorage.setItem(KEY, JSON.stringify(u))
  }

  async function signOut() {
    setUser(null)
    await AsyncStorage.removeItem(KEY)
  }

  return <Ctx.Provider value={{ user, loading, signIn, signOut }}>{children}</Ctx.Provider>
}

export function useAuth() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider")
  return ctx
}
