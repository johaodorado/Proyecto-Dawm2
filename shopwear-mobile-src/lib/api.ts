const API = process.env.EXPO_PUBLIC_API_URL || "http://127.0.0.1:8000"

export function buildUrl(path: string) {
  if (!path.startsWith("/")) path = `/${path}`
  return `${API}${path}`
}

export async function apiJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(buildUrl(path), {
    ...init,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      ...(init?.headers || {}),
    },
  })

  const text = await res.text()
  let data: any = null
  try {
    data = text ? JSON.parse(text) : null
  } catch {
    data = { detail: text }
  }

  if (!res.ok) {
    throw new Error(data?.detail || `Error ${res.status}`)
  }
  return data as T
}

export function resolveImageUrl(url: string) {
  if (!url) return ""
  if (url.startsWith("http://") || url.startsWith("https://")) return url
  return buildUrl(url)
}
