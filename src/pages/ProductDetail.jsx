import { Link, useParams } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import { useCart } from '../context/CartContext'
import { BACKEND_URL } from '../config/api'
import { getProduct } from '../api'
import { ProductDetailSkeleton } from '../components/Skeleton'

export default function ProductDetail() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const [loadedId, setLoadedId] = useState(null)
  const [error, setError] = useState('')
  const [size, setSize] = useState('')
  const [color, setColor] = useState('')
  const [qty, setQty] = useState(1)
  const [adding, setAdding] = useState(false)
  const [toast, setToast] = useState(null)
  const toastTimerRef = useRef(null)
  const { add } = useCart()
  const loading = loadedId !== id

  const showToast = (type, message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    setToast({ type, message })
    toastTimerRef.current = setTimeout(() => {
      setToast(null)
    }, 3000)
  }

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  useEffect(() => {
    let active = true

    getProduct(id)
      .then(data => {
        if (!active) return
        if (!data || !data.id) {
          setP(null)
          setLoadedId(id)
          return
        }

        const sizes = Array.isArray(data.sizes)
          ? data.sizes.filter(Boolean)
          : [...new Set((data.variants || []).map(v => v.size).filter(Boolean))]
        const colors = Array.isArray(data.colors)
          ? data.colors.filter(Boolean)
          : [...new Set((data.variants || []).map(v => v.color).filter(Boolean))]

        const primaryPath =
          data.images?.find(img => img.is_primary)?.path ||
          data.images?.[0]?.path
        const image = primaryPath
          ? (primaryPath.startsWith('http') ? primaryPath : `${BACKEND_URL}/storage/${primaryPath}`)
          : `https://picsum.photos/seed/${data.id}/600/800`

        setP({
          ...data,
          price: Number(data.price),
          desc: data.description || '',
          image,
          sizes,
          colors,
        })
        setSize(sizes[0] ?? '')
        setColor(colors[0] ?? '')
        setQty(1)
        setError('')
        setLoadedId(id)
      })
      .catch(() => {
        if (!active) return
        setP(null)
        setError('Unable to load product details. Please try again later.')
        setLoadedId(id)
      })

    return () => {
      active = false
    }
  }, [id])

  if (loading) {
    return <ProductDetailSkeleton />
  }

  if (error) {
    return (
      <main className="min-h-[calc(100vh-4.25rem)] flex items-center justify-center px-4 py-12">
        <div
          role="alert"
          className="w-full max-w-md bg-white border border-red-200 rounded-xl shadow-sm p-8 text-center"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Aura
          </p>
          <h1 className="font-serif text-2xl text-stone-900 mb-2">
            {error}
          </h1>
          <Link
            to="/products"
            className="inline-block mt-4 bg-stone-900 hover:bg-stone-800 text-white px-6 py-2.5 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    )
  }

  if (!p) {
    return (
      <main className="min-h-[calc(100vh-4.25rem)] flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md bg-white border border-stone-200 rounded-xl shadow-sm p-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Aura
          </p>
          <h1 className="font-serif text-2xl text-stone-900 mb-2">
            Product not found.
          </h1>
          <Link
            to="/products"
            className="inline-block mt-4 bg-stone-900 hover:bg-stone-800 text-white px-6 py-2.5 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors"
          >
            Back to Shop
          </Link>
        </div>
      </main>
    )
  }

  const variantLabel = [size, color].filter(Boolean).join(' / ') || 'Standard'

  const handleAddToCart = () => {
    if (adding) return
    if (p.sizes.length > 0 && !size) {
      showToast('error', 'Please select a size.')
      return
    }
    if (p.colors.length > 0 && !color) {
      showToast('error', 'Please select a color.')
      return
    }
    if (!qty || qty < 1) {
      showToast('error', 'Please enter a valid quantity.')
      return
    }

    setAdding(true)
    try {
      add(p, variantLabel, qty)
      showToast('success', 'Product added to cart successfully!')
    } catch {
      showToast('error', 'Failed to add product to cart.')
    } finally {
      setTimeout(() => setAdding(false), 300)
    }
  }

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-6 w-full max-w-md mx-auto md:max-w-none bg-white border border-stone-200 rounded-xl p-3 shadow-xs">
          <div className="aspect-[4/5] bg-[#faf7f2] rounded-lg overflow-hidden">
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="md:col-span-6 bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Aura · Collection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            {p.name}
          </h1>
          <p className="font-serif text-2xl text-stone-900 tabular-nums mt-3">
            ${p.price.toFixed(2)}
          </p>

          {p.desc && (
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed border-t border-stone-200 pt-5 mt-5 mb-6">
              {p.desc}
            </p>
          )}

          <div className="space-y-5">
            {p.sizes.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-700 mb-2.5">
                  Size
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.sizes.map(s => (
                    <button
                      type="button"
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-[3rem] px-4 py-2 rounded-lg border text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                        size === s
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900 hover:text-stone-900'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {p.colors.length > 0 && (
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-stone-700 mb-2.5">
                  Color
                </p>
                <div className="flex flex-wrap gap-2">
                  {p.colors.map(c => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setColor(c)}
                      className={`px-4 py-2 rounded-lg border text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer ${
                        color === c
                          ? 'bg-stone-900 text-white border-stone-900'
                          : 'bg-white text-stone-700 border-stone-300 hover:border-stone-900 hover:text-stone-900'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-stone-200">
              <div className="flex items-end gap-3">
                <div>
                  <label
                    htmlFor="product-qty"
                    className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Qty
                  </label>
                  <input
                    id="product-qty"
                    type="number"
                    min="1"
                    value={qty}
                    onChange={e => setQty(Number(e.target.value))}
                    className="w-24 h-11 px-3 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-center text-stone-900 tabular-nums focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors"
                  />
                </div>
                <button
                  type="button"
                  disabled={adding}
                  onClick={handleAddToCart}
                  className="flex-1 h-11 bg-stone-900 hover:bg-stone-800 disabled:opacity-60 disabled:cursor-not-allowed text-white px-6 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
                >
                  {adding ? 'Adding...' : 'Add to Cart'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-4 sm:right-6 z-50 max-w-sm rounded-xl px-4 py-3 text-sm shadow-md border flex items-center gap-2.5 ${
            toast.type === 'success'
              ? 'bg-stone-900 text-white border-stone-800'
              : 'bg-white text-red-700 border-red-200'
          }`}
        >
          {toast.type === 'success' ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 shrink-0"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </main>
  )
}
