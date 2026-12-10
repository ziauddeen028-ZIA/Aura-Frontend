import { useParams } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

const products = [
  {id:1,name:'Evening Gown',price:249,image:'https://picsum.photos/seed/d1/600/800',desc:'Floor-length evening gown in premium fabric.',sizes:['S','M','L'],colors:['Black','Navy']},
  {id:2,name:'Silk Midi',price:189,image:'https://picsum.photos/seed/d2/600/800',desc:'Effortless silk midi dress.',sizes:['XS','S','M'],colors:['Ivory','Blush']},
  {id:3,name:'Linen Wrap',price:159,image:'https://picsum.photos/seed/d3/600/800',desc:'Breathable linen wrap dress.',sizes:['S','M','L','XL'],colors:['Beige','Olive']},
]

export default function ProductDetail() {
  const { id } = useParams()
  const p = products.find(x=>x.id===Number(id))
  if (!p) return <main className="p-12">Product not found.</main>
  const [size,setSize]=useState(p.sizes[0])
  const [color,setColor]=useState(p.colors[0])
  const [qty,setQty]=useState(1)
  const { add } = useCart()
  return (
    <main className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      <img src={p.image} alt={p.name} className="w-full rounded"/>
      <div>
        <h1 className="font-serif text-4xl mb-2">{p.name}</h1>
        <p className="text-stone-500 mb-4">${p.price.toFixed(2)}</p>
        <p className="text-stone-700 mb-6">{p.desc}</p>
        <div className="mb-4">
          <p className="text-sm uppercase tracking-wide mb-2">Size</p>
          <div className="flex gap-2">{p.sizes.map(s=><button key={s} onClick={()=>setSize(s)} className={`px-4 py-2 border ${size===s?'bg-stone-900 text-white':'border-stone-300'}`}>{s}</button>)}</div>
        </div>
        <div className="mb-4">
          <p className="text-sm uppercase tracking-wide mb-2">Color</p>
          <div className="flex gap-2">{p.colors.map(c=><button key={c} onClick={()=>setColor(c)} className={`px-4 py-2 border ${color===c?'bg-stone-900 text-white':'border-stone-300'}`}>{c}</button>)}</div>
        </div>
        <div className="flex items-center gap-4 mb-6">
          <input type="number" min="1" value={qty} onChange={e=>setQty(Number(e.target.value))} className="w-20 px-3 py-2 border border-stone-300 rounded"/>
          <button onClick={()=>add(p,`${size} / ${color}`,qty)} className="flex-1 bg-stone-900 text-white py-3 uppercase tracking-wide text-sm">Add to Cart</button>
        </div>
      </div>
    </main>
  )
}
