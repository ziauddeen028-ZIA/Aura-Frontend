import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, total, remove, clear } = useCart()
  if (items.length===0) return (
    <main className="max-w-3xl mx-auto px-6 py-20 text-center">
      <h1 className="font-serif text-4xl mb-4">Your Cart</h1>
      <p className="text-stone-500 mb-6">No products in cart.</p>
      <Link to="/products" className="inline-block bg-stone-900 text-white px-8 py-3 uppercase tracking-wide text-sm">Shop Now</Link>
    </main>
  )
  return (
    <main className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-serif text-4xl mb-8">Your Cart</h1>
      {items.map(x => (
        <div key={x.id+x.variant} className="flex gap-4 border-b border-stone-200 py-4">
          <img src={x.image} alt="" className="w-24 h-32 object-cover rounded"/>
          <div className="flex-1">
            <p className="font-medium">{x.name}</p>
            <p className="text-xs text-stone-500">{x.variant}</p>
            <p className="text-sm">Qty: {x.qty}</p>
            <p className="font-semibold">${(x.price*x.qty).toFixed(2)}</p>
          </div>
          <button onClick={()=>remove(x.id,x.variant)} className="text-stone-400 self-start">Remove</button>
        </div>
      ))}
      <div className="mt-6 flex justify-between items-center">
        <p className="font-serif text-2xl">Total: ${total.toFixed(2)}</p>
        <div className="flex gap-3">
          <button onClick={clear} className="px-6 py-3 border border-stone-300">Clear</button>
          <button className="bg-stone-900 text-white px-8 py-3 uppercase tracking-wide text-sm">Checkout</button>
        </div>
      </div>
    </main>
  )
}
