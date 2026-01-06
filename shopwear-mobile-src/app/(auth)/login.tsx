import { useState } from "react"
import { View, Text, TextInput, Pressable } from "react-native"
import { useAuth } from "@/providers/AuthProvider"

export default function Login() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState("admin@shopwear.com")
  const [pass, setPass] = useState("1234")
  const [err, setErr] = useState("")

  async function onLogin() {
    setErr("")
    try {
      await signIn(email.trim(), pass)
    } catch (e: any) {
      setErr(e?.message || "Error")
    }
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 22, fontWeight: "700" }}>Login</Text>

      <TextInput value={email} onChangeText={setEmail} placeholder="Email" autoCapitalize="none"
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

      <TextInput value={pass} onChangeText={setPass} placeholder="Clave" secureTextEntry
        style={{ borderWidth: 1, padding: 12, borderRadius: 10 }} />

      {err ? <Text style={{ color: "red" }}>{err}</Text> : null}

      <Pressable onPress={onLogin} style={{ backgroundColor: "#45DCED", padding: 12, borderRadius: 10 }}>
        <Text style={{ textAlign: "center", fontWeight: "700" }}>Entrar</Text>
      </Pressable>

      <Text style={{ fontSize: 12, opacity: 0.7 }}>admin@shopwear.com / 1234</Text>
    </View>
  )
}
