import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { API_BASE_URL } from '../config/api'
import { AdminEditSkeleton } from '../components/Skeleton'

export default function AdminEdit() {
  const { id } = useParams()
  const nav = useNavigate()
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    sizes: '',
    colors: '',
  })
  const [loadedId, setLoadedId] = useState(null)
  const [error, setError] = useState('')
  const loading = loadedId !== id

  useEffect(() => {
    let active = true
    fetch(`${API_BASE_URL}/products/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Failed to load product')
        return r.json()
      })
      .then(p => {
        if (!active) return
        setForm({
          name: p.name,
          price: p.price,
          description: p.description || '',
          sizes: '',
          colors: '',
        })
        setError('')
        setLoadedId(id)
      })
      .catch(() => {
        if (!active) return
        setError('Unable to load product details.')
        setLoadedId(id)
      })
    return () => {
      active = false
    }
  }, [id])

  const submit = async e => {
    e.preventDefault()
    await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'X-Admin-Token': 'secret123',
      },
      body: JSON.stringify(form),
    })
    nav('/admin/dashboard')
  }

  const inputClass =
    'w-full px-3.5 py-2.5 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors'

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-6 mb-8 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
            Aura · Admin
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Edit Product
          </h1>
        </div>

        <Link
          to="/admin/dashboard"
          className="text-xs uppercase tracking-widest text-stone-600 hover:text-stone-900 underline underline-offset-4 transition-colors self-start sm:self-auto"
        >
          Back to Dashboard
        </Link>
      </div>

      {loading ? (
        <AdminEditSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="bg-white border border-red-200 rounded-xl p-8 text-center"
        >
          <p className="text-sm text-red-700">{error}</p>
        </div>
      ) : (
        <section className="bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8">
        <form onSubmit={submit} className="space-y-8">
          <div>
            <h2 className="font-serif text-lg text-stone-900 pb-3 mb-4 border-b border-stone-100">
              Product Details
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="edit-product-name"
                    className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Product Name
                  </label>
                  <input
                    id="edit-product-name"
                    placeholder="e.g. Silk Midi Dress"
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="edit-product-price"
                    className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                  >
                    Price ($)
                  </label>
                  <input
                    id="edit-product-price"
                    type="number"
                    placeholder="189.00"
                    value={form.price}
                    onChange={e => setForm({ ...form, price: e.target.value })}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="edit-product-description"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Description
                </label>
                <textarea
                  id="edit-product-description"
                  rows={4}
                  placeholder="Describe the fabric, fit, and styling details..."
                  value={form.description}
                  onChange={e =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </div>

          <div>
            <h2 className="font-serif text-lg text-stone-900 pb-3 mb-4 border-b border-stone-100">
              Variants
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="edit-product-sizes"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Sizes
                </label>
                <input
                  id="edit-product-sizes"
                  value={form.sizes}
                  onChange={e => setForm({ ...form, sizes: e.target.value })}
                  placeholder="Sizes (comma)"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-product-colors"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Colors
                </label>
                <input
                  id="edit-product-colors"
                  value={form.colors}
                  onChange={e => setForm({ ...form, colors: e.target.value })}
                  placeholder="Colors (comma)"
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-stone-200 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3">
            <Link
              to="/admin/dashboard"
              className="w-full sm:w-auto text-center border border-stone-300 hover:bg-stone-100 text-stone-700 px-6 py-3 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="w-full sm:w-auto bg-stone-900 hover:bg-stone-800 text-white px-8 py-3 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
            >
              Save
            </button>
          </div>
        </form>
      </section>
      )}
    </main>
  )
}
