import { useState } from 'react'
import { API_BASE_URL } from '../config/api'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    mobile: '',
    product: '',
    message: '',
  })
  const [sent, setSent] = useState(false)

  const submit = async e => {
    e.preventDefault()
    await fetch('${API_BASE_URL}/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSent(true)
  }

  const inputClass =
    'w-full px-3.5 py-2.5 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors'

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8">
          <div className="mb-6">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-1.5">
              Aura · Concierge
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
              Contact Us
            </h1>
            <p className="text-sm text-stone-500 mt-1.5">
              Reach out for styling advice, sizing, or bespoke enquiries.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  required
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-mobile"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="contact-mobile"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={form.mobile}
                  onChange={e => setForm({ ...form, mobile: e.target.value })}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-product"
                  className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
                >
                  Product
                </label>
                <select
                  id="contact-product"
                  value={form.product}
                  onChange={e => setForm({ ...form, product: e.target.value })}
                  className={inputClass}
                >
                  <option value="">Select Product (optional)</option>
                  <option>Evening Gown</option>
                  <option>Silk Midi</option>
                  <option>Linen Wrap</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                placeholder="How can we help?"
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className={inputClass}
                rows={4}
              />
            </div>

            <div className="pt-1">
              <button
                type="submit"
                className="w-full sm:w-auto bg-stone-900 hover:bg-stone-800 text-white px-8 py-3 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer"
              >
                Send Enquiry
              </button>
            </div>

            {sent && (
              <p
                role="status"
                className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm rounded-lg px-4 py-3"
              >
                Thank you! We&apos;ll be in touch.
              </p>
            )}
          </form>
        </div>

        <div className="lg:col-span-5 bg-white border border-stone-200 rounded-xl shadow-xs p-3">
          <div className="h-72 sm:h-96 lg:h-[460px] rounded-lg overflow-hidden bg-stone-100">
            <iframe
              title="map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0!2d-122.4194!3d37.7749!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjYiTiAxMjLCsDI1JzA5LjgiVw!5e0!3m2!1sen!2sus!4v1"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </main>
  )
}
