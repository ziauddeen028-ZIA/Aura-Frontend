import { useState } from 'react'

export default function Contact() {
  const [form,setForm]=useState({name:'',email:'',mobile:'',product:'',message:''})
  const [sent,setSent]=useState(false)
  const submit=async e=>{e.preventDefault(); await fetch('http://127.0.0.1:8000/api/enquiries',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(form)}); setSent(true)}
  return (
    <main className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-12">
      <div>
        <h1 className="font-serif text-4xl mb-6">Contact Us</h1>
        <form onSubmit={submit} className="space-y-4">
          <input required placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
          <input required type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
          <input required placeholder="Mobile Number" value={form.mobile} onChange={e=>setForm({...form,mobile:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded"/>
          <select value={form.product} onChange={e=>setForm({...form,product:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded">
            <option value="">Select Product (optional)</option>
            <option>Evening Gown</option><option>Silk Midi</option><option>Linen Wrap</option>
          </select>
          <textarea placeholder="Message" value={form.message} onChange={e=>setForm({...form,message:e.target.value})} className="w-full px-4 py-3 border border-stone-300 rounded" rows={4}/>
          <button className="bg-stone-900 text-white px-8 py-3 uppercase tracking-wide text-sm">Send Enquiry</button>
          {sent && <p className="text-green-700">Thank you! We'll be in touch.</p>}
        </form>
      </div>
      <div className="h-96 rounded overflow-hidden">
        <iframe title="map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1" className="w-full h-full border-0" loading="lazy"/>
      </div>
    </main>
  )
}
