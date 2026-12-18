import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProducts } from '../api'
import { BACKEND_URL } from '../config/api'
import { ProductGridSkeleton } from '../components/Skeleton'

export default function Products() {
  const [q, setQ] = useState('')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true
    getProducts()
      .then(data => {
        if (!active) return
        setProducts(Array.isArray(data) ? data : [])
        setLoading(false)
      })
      .catch(() => {
        if (!active) return
        setError('Unable to load products. Please try again later.')
        setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(q.toLowerCase())
  )

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-6 mb-8 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
            Aura
          </p>
          <div className="flex items-baseline gap-3">
            <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
              Shop
            </h1>
            <span className="text-xs uppercase tracking-wider text-stone-500">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>
          </div>
        </div>

        <div className="relative w-full md:w-80">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search dresses..."
            aria-label="Search dresses"
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors"
          />
        </div>
      </div>

      {loading && products.length === 0 ? (
        <ProductGridSkeleton count={8} />
      ) : error ? (
        <div
          role="alert"
          className="bg-white border border-red-200 rounded-xl p-8 text-center"
        >
          <p className="text-sm text-red-700">{error}</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-stone-200 rounded-xl p-10 text-center">
          <p className="text-sm text-stone-500">
            No products found{q ? ` for "${q}"` : ''}.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
          {filtered.map(p => (
            <Link
              to={`/products/${p.id}`}
              key={p.id}
              className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-stone-300 transition-all duration-200"
            >
              <div className="aspect-[4/5] bg-[#faf7f2] border-b border-stone-100 overflow-hidden">
                <img
                  src={
                    p.images?.[0]?.path
                      ? (p.images[0].path.startsWith('http') ? p.images[0].path : `${BACKEND_URL}/storage/${p.images[0].path}`)
                      : `https://picsum.photos/seed/${p.id}/600/800`
                  }
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <h2 className="font-serif text-base text-stone-900 leading-snug line-clamp-2 group-hover:text-stone-700 transition-colors">
                  {p.name}
                </h2>
                <p className="text-sm font-medium text-stone-700 tabular-nums">
                  ${Number(p.price).toFixed(2)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </main>
  )
}
