import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { count, items, total, remove } = useCart()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-serif tracking-widest text-stone-900">AURA</Link>
        <nav className="hidden md:flex gap-8 text-sm uppercase tracking-wide text-stone-700">
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/contact">Contact</Link>
        </nav>
        <div className="flex items-center gap-4">
          {user ? <button onClick={logout} className="w-8 h-8 rounded-full bg-stone-900 text-white text-sm">{user.name.charAt(0).toUpperCase()}</button> : <Link to="/login" className="text-sm text-stone-700">Login</Link>}
          <Link to="/admin/login" className="text-sm text-stone-700">Admin</Link>
          <Link
            to="/cart"
            onClick={() => setOpen(false)}
            className="relative z-10 inline-flex items-center"
          >
            <span className="text-sm text-stone-900">Cart</span>
            {count > 0 && (
              <span className="absolute -top-2 -right-3 bg-stone-900 text-white text-xs rounded-full px-2">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
      {open && (
        <div className="fixed inset-0 bg-black/40 z-[100]" onClick={() => setOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-96 bg-white p-6 overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-serif text-xl">Your Cart</h2>
              <button onClick={() => setOpen(false)}>X</button>
            </div>
            {items.length === 0 && <p className="text-stone-500">Empty cart.</p>}
            {items.map(x => (
              <div key={x.id + x.variant} className="flex gap-3 mb-4">
                <img src={x.image} alt="" className="w-16 h-20 object-cover rounded" />
                <div className="flex-1">
                  <p className="font-medium">{x.name}</p>
                  <p className="text-xs text-stone-500">{x.variant}</p>
                  <p className="text-sm">x{x.qty} - ${(x.price * x.qty).toFixed(2)}</p>
                </div>
                <button onClick={() => remove(x.id, x.variant)} className="text-stone-400">X</button>
              </div>
            ))}
            {items.length > 0 && (
              <div className="border-t pt-4 mt-4">
                <p className="font-semibold">Total: ${total.toFixed(2)}</p>
                <button className="mt-4 w-full bg-stone-900 text-white py-3 rounded">Checkout</button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
