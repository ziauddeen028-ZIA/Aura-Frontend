import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'
import { BACKEND_URL } from '../config/api'
import Contact from './Contact'

function img(p) {
  const path = p?.images?.find(i=>i.is_primary)?.path || p?.images?.[0]?.path
  return path ? (path.startsWith('http') ? path : `${BACKEND_URL}/storage/${path}`) : `https://picsum.photos/seed/${p?.id}/600/800`
}

export default function Home() {
  const [products, setProducts] = useState([])
  useEffect(() => { getProducts().then(d => setProducts(Array.isArray(d) ? d : [])) }, [])
  const featured = [products[0], products[1], products[3]].filter(Boolean)
  return (
    <main>
      <section className="h-[80vh] flex items-center justify-center relative overflow-hidden">
        <img src="https://i.pinimg.com/1200x/8f/de/ed/8fdeedd7a76d6be11c4d2cc35d2fdcf6.jpg" alt="" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-black/40"/>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-[0.3em] text-sm mb-4">New Collection</p>
          <h1 className="font-serif text-6xl md:text-8xl mb-6">AURA</h1>
          <p className="max-w-md mx-auto mb-8">Premium dresses crafted for the modern woman. Timeless elegance, effortless style.</p>
          <a href="/products" className="inline-block bg-white text-stone-900 px-8 py-3 uppercase tracking-wide text-sm">Shop Now</a>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-serif text-3xl mb-8 text-center">Featured</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map(p=>(
            <Link to={`/products/${p.id}`} key={p.id} className="group">
              <div className="aspect-[3/4] bg-stone-200 rounded overflow-hidden mb-3">
                <img src={img(p)} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition"/>
              </div>
              <p className="font-medium">{p.name}</p>
              <p className="text-stone-500 text-sm">${Number(p.price).toFixed(2)}</p>
            </Link>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  )
}
