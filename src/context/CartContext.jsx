import { createContext, useContext, useState, useEffect } from 'react'
const CartContext = createContext()
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
  useEffect(() => localStorage.setItem('cart', JSON.stringify(items)), [items])
  const add = (p, variant, qty=1) => setItems(prev => {
    const i = prev.find(x => x.id===p.id && x.variant===variant)
    if (i) return prev.map(x => x===i ? {...x, qty:x.qty+qty} : x)
    return [...prev, { id:p.id, name:p.name, price:p.price, image:p.image, variant, qty }]
  })
  const remove = (id, variant) => setItems(prev => prev.filter(x => !(x.id===id && x.variant===variant)))
  const clear = () => setItems([])
  const total = items.reduce((s,x)=>s+x.price*x.qty,0)
  const count = items.reduce((s,x)=>s+x.qty,0)
  return <CartContext.Provider value={{items,add,remove,clear,total,count}}>{children}</CartContext.Provider>
}
export const useCart = () => useContext(CartContext)
