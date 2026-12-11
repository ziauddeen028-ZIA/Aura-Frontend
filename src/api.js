export const API = 'http://127.0.0.1:8000/api'

export async function getProducts() {
  const r = await fetch(`${API}/products`)
  return r.json()
}

export async function getProduct(id) {
  const r = await fetch(`${API}/products/${id}`)
  if (!r.ok) return null
  return r.json()
}
