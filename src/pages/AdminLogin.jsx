import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
export default function AdminLogin() {
  const [email,setEmail]=useState('')
  const [pw,setPw]=useState('')
  const [err,setErr]=useState('')
  const nav=useNavigate()
  const submit=e=>{
    e.preventDefault()
    if(email==='adminaura@gmail.com' && pw==='admin_aura_007'){ localStorage.setItem('admin','1'); nav('/admin/dashboard') }
    else setErr('Invalid credentials')
  }
  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <h1 className="font-serif text-4xl mb-8 text-center">Admin Login</h1>
      <form onSubmit={submit} className="space-y-4">
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <button className="w-full bg-stone-900 text-white py-3 uppercase tracking-wide text-sm">Sign In</button>
        {err && <p className="text-red-600 text-sm">{err}</p>}
      </form>
    </main>
  )
}
