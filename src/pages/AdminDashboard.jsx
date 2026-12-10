import { useEffect, useState } from 'react'
import { getProducts } from '../api'
import { Link } from 'react-router-dom'

export default function AdminDashboard() {
  const [products,setProducts]=useState([])
  useEffect(()=>{ getProducts().then(d=>setProducts(Array.isArray(d)?d:[])) },[])
  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-serif text-4xl mb-8">Admin Dashboard</h1>
      <Link to="/admin" className="inline-block mb-6 bg-stone-900 text-white px-6 py-2">Add Product</Link>
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-stone-100 p-6 rounded"><p className="text-stone-500 text-sm">Products</p><p className="text-3xl font-serif">{products.length}</p></div>
        <div className="bg-stone-100 p-6 rounded"><p className="text-stone-500 text-sm">Categories</p><p className="text-3xl font-serif">-</p></div>
        <div className="bg-stone-100 p-6 rounded"><p className="text-stone-500 text-sm">Enquiries</p><p className="text-3xl font-serif">-</p></div>
      </div>
      <h2 className="font-serif text-2xl mb-4">Products</h2>
      <div className="divide-y border border-stone-200 rounded">
        {products.map(p=>(
          <div key={p.id} className="flex justify-between px-4 py-3">
            <span>{p.name}</span>
            <span className="text-stone-500">${Number(p.price).toFixed(2)}</span>
          </div>
        ))}
      </div>
    </main>
  )
}
