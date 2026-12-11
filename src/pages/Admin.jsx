import { useState } from 'react'
import { API_BASE_URL } from '../config/api'
import { Link } from 'react-router-dom'

export default function Admin() {
  const [form, setForm] = useState({
    name: '',
    price: '',
    description: '',
    sizes: '',
    colors: '',
  })
  const [files, setFiles] = useState([])
  const [msg, setMsg] = useState('')

  const submit = async e => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('name', form.name)
    fd.append('price', form.price)
    fd.append('description', form.description)
    fd.append('sizes', form.sizes)
    fd.append('colors', form.colors)
    Array.from(files).forEach(f => fd.append('images[]', f))
    const r = await fetch(`${API_BASE_URL}/products`, {
      method: 'POST',
      body: fd,
      headers: { 'X-Admin-Token': 'secret123' },
    })
    setMsg(r.ok ? 'Product added!' : 'Failed')
  }

  const inputClass =
    'w-full px-3.5 py-2.5 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors'

  const fileList = Array.from(files)

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-6 mb-8 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
            Aura · Admin
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Add Product
          </h1>
        </div>

        <Link
          to="/admin/dashboard"
          className="text-xs uppercase tracking-widest text-stone-600 hover:text-stone-900 underline underline-offset-4 transition-colors self-start sm:self-auto"
        >
          Back to Dashboard
        </Link>
      </div>

      <section className="bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8">
        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="product-name"
                className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Product Name
              </label>
              <input
                id="product-name"
                required
                placeholder="e.g. Silk Midi Dress"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="product-price"
                className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Price ($)
              </label>
              <input
                id="product-price"
                required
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
              htmlFor="product-description"
              className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
            >
              Description
            </label>
            <textarea
              id="product-description"
              rows={4}
              placeholder="Describe the fabric, fit, and styling details..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              className={`${inputClass} resize-y`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="product-sizes"
                className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Sizes
              </label>
              <input
                id="product-sizes"
                placeholder="XS, S, M, L"
                value={form.sizes}
                onChange={e => setForm({ ...form, sizes: e.target.value })}
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor="product-colors"
                className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Colors
              </label>
              <input
                id="product-colors"
                placeholder="Black, Ivory, Olive"
                value={form.colors}
                onChange={e => setForm({ ...form, colors: e.target.value })}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5">
              Product Images
            </span>
            <label
              htmlFor="product-images"
              className="flex flex-col items-center justify-center w-full border border-dashed border-stone-300 hover:border-stone-500 bg-[#faf7f2]/60 hover:bg-[#faf7f2] rounded-xl px-6 py-7 text-center cursor-pointer transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-6 h-6 text-stone-500 mb-2"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
              <span className="text-sm font-medium text-stone-800">
                Click to upload images
              </span>
              <span className="text-xs text-stone-500 mt-1">
                PNG, JPG, or WEBP · Multiple files supported
              </span>
              <input
                id="product-images"
                type="file"
                multiple
                accept="image/*"
                onChange={e => setFiles(e.target.files)}
                className="sr-only"
              />
            </label>

            {fileList.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-2">
                {fileList.map((file, idx) => (
                  <span
                    key={`${file.name}-${idx}`}
                    className="inline-block text-xs text-stone-700 bg-[#faf7f2] border border-stone-200 rounded-md px-2.5 py-1"
                  >
                    {file.name}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-stone-900 hover:bg-stone-800 text-white px-8 py-3 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
            >
              Add Product
            </button>

            {msg && (
              <p
                role="status"
                className={`text-sm rounded-lg px-4 py-2 border ${
                  msg === 'Product added!'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                {msg}
              </p>
            )}
          </div>
        </form>
      </section>
    </main>
  )
}
