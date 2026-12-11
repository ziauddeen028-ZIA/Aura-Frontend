import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

const products = [
  { id: 1, name: 'Evening Gown', price: 249, image: 'https://picsum.photos/seed/d1/600/800', desc: 'Floor-length evening gown in premium fabric.', sizes: ['S', 'M', 'L'], colors: ['Black', 'Navy'] },
  { id: 2, name: 'Silk Midi', price: 189, image: 'https://picsum.photos/seed/d2/600/800', desc: 'Effortless silk midi dress.', sizes: ['XS', 'S', 'M'], colors: ['Ivory', 'Blush'] },
  { id: 3, name: 'Linen Wrap', price: 159, image: 'https://picsum.photos/seed/d3/600/800', desc: 'Breathable linen wrap dress.', sizes: ['S', 'M', 'L', 'XL'], colors: ['Beige', 'Olive'] },
]

export default function ProductDetail() {
  const { id } = useParams()
  const p = products.find(x => x.id === Number(id))
  const [size, setSize] = useState(p?.sizes[0] ?? '')
  const [color, setColor] = useState(p?.colors[0] ?? '')
  const [qty, setQty] = useState(1)
  const { add } = useCart()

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

          <p className="text-sm sm:text-base text-stone-600 leading-relaxed border-t border-stone-200 pt-5 mt-5 mb-6">
            {p.desc}
          </p>

          <div className="space-y-5">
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
                  onClick={() => add(p, `${size} / ${color}`, qty)}
                  className="flex-1 h-11 bg-stone-900 hover:bg-stone-800 text-white px-6 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
