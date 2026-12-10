import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'

export default function Products() {
  const [q,setQ]=useState('')
  const [products,setProducts]=useState([])
  useEffect(()=>{ getProducts().then(setProducts) },[])
  const filtered = products.filter(p=>p.name.toLowerCase().includes(q.toLowerCase()))
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-serif text-4xl mb-8">Shop</h1>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search dresses..." className="mb-8 px-4 py-2 border border-stone-300 rounded w-full md:w-80"/>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {filtered.map(p=>(
          <Link to={`/products/${p.id}`} key={p.id} className="group">
            <div className="aspect-[3/4] bg-stone-200 rounded overflow-hidden mb-3">
              <img src={p.images?.[0]?.path ? `http://127.0.0.1:8000/storage/${p.images[0].path}` : `https://picsum.photos/seed/${p.id}/600/800`} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition"/>
            </div>
            <p className="font-medium">{p.name}</p>
            <p className="text-stone-500 text-sm">${Number(p.price).toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </main>
  )
}
