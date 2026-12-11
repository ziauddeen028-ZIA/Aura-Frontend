import { API_BASE_URL, BACKEND_URL } from './config/api'
export const API = API_BASE_URL
export async function getProducts() {
  const r = await fetch(`${API}/products`)
  return r.json()
}
export async function getProduct(id) {
  const r = await fetch(`${API}/products/${id}`)
  return r.json()
}
export { BACKEND_URL }
