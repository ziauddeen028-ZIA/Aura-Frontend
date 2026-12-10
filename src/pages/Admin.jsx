import { useState } from 'react'

export default function Admin() {
  const [form,setForm]=useState({name:'',price:'',description:'',sizes:'',colors:''})
  const [files,setFiles]=useState([])
  const [msg,setMsg]=useState('')
  const submit=async(e)=>{
    e.preventDefault()
    const fd=new FormData()
    fd.append('name',form.name)
    fd.append('price',form.price)
    fd.append('description',form.description);fd.append('sizes',form.sizes);fd.append('colors',form.colors)
    Array.from(files).forEach(f=>fd.append('images[]',f))
    const r=await fetch('http://127.0.0.1:8000/api/products',{method:'POST',body:fd,headers:{'X-Admin-Token':'secret123'}})
    setMsg(r.ok?'Product added!':'Failed')
  }
  return (
    <main className="max-w-2xl mx-auto px-6 py-12">
      <h1 className="font-serif text-4xl mb-8">Admin: Add Product</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input required type="number" placeholder="Price" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input placeholder="Sizes (comma)" value={form.sizes} onChange={e=>setForm({...form,sizes:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input placeholder="Colors (comma)" value={form.colors} onChange={e=>setForm({...form,colors:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input type="file" multiple accept="image/*" onChange={e=>setFiles(e.target.files)} className="w-full"/>
        <button className="bg-stone-900 text-white px-8 py-3 uppercase tracking-wide text-sm">Add Product</button>
        {msg && <p>{msg}</p>}
      </form>
    </main>
  )
}
