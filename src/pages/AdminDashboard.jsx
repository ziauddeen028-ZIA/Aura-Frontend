import { useEffect, useState } from 'react'
import { getProducts } from '../api'
import { API_BASE_URL } from '../config/api'
import { Link, useNavigate } from 'react-router-dom'
import { AdminDashboardSkeleton } from '../components/Skeleton'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [enquiries, setEnquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const load = () => {
    Promise.all([
      getProducts(),
      fetch(`${API_BASE_URL}/enquiries`).then(r => r.json()),
    ])
      .then(([prodData, enqData]) => {
        setProducts(Array.isArray(prodData) ? prodData : [])
        setEnquiries(Array.isArray(enqData) ? enqData : [])
        setError('')
        setLoading(false)
      })
      .catch(() => {
        setError('Unable to load dashboard data. Please try again later.')
        setLoading(false)
      })
  }

  useEffect(() => {
    load()
  }, [])

  const del = async id => {
    if (!confirm('Delete?')) return
    await fetch(`${API_BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { 'X-Admin-Token': 'secret123' },
    })
    load()
  }

  const edit = p => navigate(`/admin/edit/${p.id}`)

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-6 mb-8 border-b border-stone-200">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
            Aura · Admin
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Admin Dashboard
          </h1>
        </div>

        <Link
          to="/admin"
          className="inline-flex items-center justify-center gap-2 bg-stone-900 hover:bg-stone-800 text-white px-5 py-2.5 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors self-start sm:self-auto"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-3.5 h-3.5"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Product
        </Link>
      </div>

      {loading && products.length === 0 && enquiries.length === 0 ? (
        <AdminDashboardSkeleton />
      ) : error ? (
        <div
          role="alert"
          className="bg-white border border-red-200 rounded-xl p-8 text-center"
        >
          <p className="text-sm text-red-700">{error}</p>
        </div>
      ) : (
        <>
          <section
        className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10"
        aria-label="Store statistics"
      >
        <div className="bg-white border border-stone-200 rounded-xl shadow-xs p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            Products
          </p>
          <p className="font-serif text-3xl text-stone-900 mt-2 tabular-nums">
            {products.length}
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl shadow-xs p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            Categories
          </p>
          <p className="font-serif text-3xl text-stone-900 mt-2 tabular-nums">
            -
          </p>
        </div>

        <div className="bg-white border border-stone-200 rounded-xl shadow-xs p-5 sm:p-6">
          <p className="text-xs font-medium uppercase tracking-wider text-stone-500">
            Enquiries
          </p>
          <p className="font-serif text-3xl text-stone-900 mt-2 tabular-nums">
            {enquiries.length}
          </p>
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-xl shadow-xs overflow-hidden mb-10">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl text-stone-900">Products</h2>
          <span className="text-xs uppercase tracking-wider text-stone-500">
            {products.length} {products.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#faf7f2] border-b border-stone-200 text-xs font-medium uppercase tracking-wider text-stone-500">
                <th scope="col" className="px-5 py-3">
                  Product
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Price
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-sm">
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-5 py-8 text-center text-stone-500"
                  >
                    No products available.
                  </td>
                </tr>
              ) : (
                products.map(p => (
                  <tr
                    key={p.id}
                    className="hover:bg-[#faf7f2]/60 transition-colors"
                  >
                    <td className="px-5 py-3.5 font-medium text-stone-900">
                      {p.name}
                    </td>
                    <td className="px-5 py-3.5 text-right text-stone-700 tabular-nums whitespace-nowrap">
                      ${Number(p.price).toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => edit(p)}
                          className="text-xs uppercase tracking-wider text-stone-700 hover:text-stone-900 border border-stone-300 hover:border-stone-900 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => del(p.id)}
                          className="text-xs uppercase tracking-wider text-red-700 hover:bg-red-50 border border-red-200 hover:border-red-300 px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      <section className="bg-white border border-stone-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl text-stone-900">Enquiries</h2>
          <span className="text-xs uppercase tracking-wider text-stone-500">
            {enquiries.length}{' '}
            {enquiries.length === 1 ? 'enquiry' : 'enquiries'}
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {enquiries.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-stone-500">
              No enquiries yet.
            </p>
          ) : (
            enquiries.map(e => (
              <div
                key={e.id}
                className="px-5 py-4 hover:bg-[#faf7f2]/60 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <p className="font-medium text-sm text-stone-900">{e.name}</p>
                  <p className="text-xs text-stone-500">
                    {e.email}
                    {e.mobile ? ` · ${e.mobile}` : ''}
                  </p>
                </div>
                {e.message && (
                  <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
                    {e.message}
                  </p>
                )}
              </div>
            ))
          )}
        </div>
      </section>
        </>
      )}
    </main>
  )
}
