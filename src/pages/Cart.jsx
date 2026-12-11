import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { items, total, remove, clear } = useCart()

  if (items.length === 0) {
    return (
      <main className="min-h-[calc(100vh-4.25rem)] flex items-center justify-center px-4 py-12 sm:px-6">
        <div className="w-full max-w-md bg-white border border-stone-200 rounded-xl shadow-sm p-8 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Aura
          </p>
          <h1 className="font-serif text-3xl text-stone-900 tracking-tight mb-2">
            Your Cart
          </h1>
          <p className="text-sm text-stone-500 mb-7">
            No products in cart.
          </p>
          <Link
            to="/products"
            className="inline-block w-full sm:w-auto bg-stone-900 hover:bg-stone-800 text-white px-8 py-3 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </main>
    )
  }

  const itemCount = items.reduce((sum, x) => sum + x.qty, 0)

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-6 mb-8 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
            Aura
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Your Cart
          </h1>
        </div>
        <Link
          to="/products"
          className="text-xs uppercase tracking-widest text-stone-600 hover:text-stone-900 underline underline-offset-4 transition-colors self-start sm:self-auto"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-8 space-y-4" aria-label="Cart items">
          {items.map(x => (
            <div
              key={x.id + x.variant}
              className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 flex gap-4 sm:gap-5 items-start"
            >
              <div className="w-20 h-26 sm:w-24 sm:h-32 shrink-0 bg-[#faf7f2] border border-stone-200/80 rounded-lg overflow-hidden">
                <img
                  src={x.image}
                  alt={x.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0 flex flex-col justify-between self-stretch">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                  <div className="min-w-0">
                    <h2 className="font-serif text-lg text-stone-900 leading-snug">
                      {x.name}
                    </h2>
                    {x.variant && (
                      <p className="text-xs uppercase tracking-wider text-stone-500 mt-1">
                        {x.variant}
                      </p>
                    )}
                  </div>
                  <p className="text-base font-medium text-stone-900 tabular-nums shrink-0 mt-1 sm:mt-0">
                    ${(x.price * x.qty).toFixed(2)}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-4 pt-4 mt-3 border-t border-stone-100">
                  <div className="flex items-center gap-3 text-sm text-stone-600">
                    <span>Qty: {x.qty}</span>
                    <span className="text-stone-300">|</span>
                    <span className="text-stone-500 tabular-nums">
                      ${Number(x.price).toFixed(2)} each
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => remove(x.id, x.variant)}
                    className="text-xs uppercase tracking-wider text-stone-500 hover:text-red-700 border border-stone-200 hover:border-red-200 hover:bg-red-50/50 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </section>

        <aside
          className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-stone-200 rounded-xl shadow-sm p-6"
          aria-label="Order summary"
        >
          <h2 className="font-serif text-xl text-stone-900 pb-4 border-b border-stone-200">
            Order Summary
          </h2>

          <div className="space-y-3 py-4 border-b border-stone-200 text-sm">
            <div className="flex items-center justify-between text-stone-600">
              <span>Items</span>
              <span className="tabular-nums text-stone-900">{itemCount}</span>
            </div>
            <div className="flex items-center justify-between text-stone-600">
              <span>Subtotal</span>
              <span className="tabular-nums text-stone-900">
                ${total.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="flex items-baseline justify-between py-4">
            <span className="text-xs font-medium uppercase tracking-wider text-stone-700">
              Total
            </span>
            <span className="font-serif text-2xl text-stone-900 tabular-nums">
              ${total.toFixed(2)}
            </span>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              className="w-full bg-stone-900 hover:bg-stone-800 text-white py-3.5 px-6 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
            >
              Checkout
            </button>
            <button
              type="button"
              onClick={clear}
              className="w-full bg-transparent hover:bg-stone-100 text-stone-700 border border-stone-300 py-3 px-6 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
            >
              Clear Cart
            </button>
          </div>
        </aside>
      </div>
    </main>
  )
}
