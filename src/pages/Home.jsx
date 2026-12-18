import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'
import { BACKEND_URL } from '../config/api'
import Contact from './Contact'

const heroImages = [
  'https://i.pinimg.com/1200x/8f/de/ed/8fdeedd7a76d6be11c4d2cc35d2fdcf6.jpg',
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1483985988635-7672835d01b3?auto=format&fit=crop&w=1600&q=80',
]

function img(p) {
  const path = p?.images?.find(i=>i.is_primary)?.path || p?.images?.[0]?.path
  return path ? (path.startsWith('http') ? path : `${BACKEND_URL}/storage/${path}`) : `https://picsum.photos/seed/${p?.id}/600/800`
}

export default function Home() {
  const [products, setProducts] = useState([])
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => { getProducts().then(d => setProducts(Array.isArray(d) ? d : [])) }, [])

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setSlide(prev => (prev + 1) % heroImages.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [paused])

  const featured = [products[0], products[1], products[3]].filter(Boolean)
  return (
    <main>
      <section
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="h-[70vh] sm:h-[78vh] lg:h-[85vh] min-h-[480px] max-h-[820px] flex items-center justify-center relative overflow-hidden bg-stone-900"
      >
        {heroImages.map((src, i) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
              i === slide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-black/45" />
        <div className="relative z-10 text-center text-white px-4 sm:px-6">
          <p className="uppercase tracking-[0.3em] text-xs sm:text-sm mb-4">New Collection</p>
          <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl mb-6">AURA</h1>
          <p className="max-w-md mx-auto mb-8 text-sm sm:text-base">Premium dresses crafted for the modern woman. Timeless elegance, effortless style.</p>
          <a href="/products" className="inline-block bg-white text-stone-900 hover:bg-stone-100 transition-colors px-8 py-3 uppercase tracking-wide text-sm">Shop Now</a>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2">
          {heroImages.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                i === slide ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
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
