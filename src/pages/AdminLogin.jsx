import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [pw, setPw] = useState('')
  const [err, setErr] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const nav = useNavigate()

  const submit = e => {
    e.preventDefault()
    if (email === 'adminaura@gmail.com' && pw === 'admin_aura_007') {
      localStorage.setItem('admin', '1')
      nav('/admin/dashboard')
    } else {
      setErr('Invalid credentials')
    }
  }

  return (
    <main className="min-h-[calc(100vh-4.25rem)] flex items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      <div className="w-full max-w-md bg-white border border-stone-200 rounded-xl shadow-sm p-6 sm:p-8">
        <div className="text-center mb-7">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Aura
          </p>
          <h1 className="font-serif text-3xl text-stone-900 tracking-tight">
            Admin Login
          </h1>
          <p className="text-sm text-stone-500 mt-1.5">
            Sign in with your administrator credentials
          </p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              placeholder="admin@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-medium uppercase tracking-wider text-stone-700 mb-1.5"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={pw}
                onChange={e => setPw(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-10 bg-[#faf7f2]/60 border border-stone-300 rounded-lg text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900 focus:ring-1 focus:ring-stone-900 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-4 h-4"
                    aria-hidden="true"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {err && (
            <p
              role="alert"
              className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3.5 py-2.5"
            >
              {err}
            </p>
          )}

          <button
            type="submit"
            className="w-full bg-stone-900 hover:bg-stone-800 text-white py-3 px-4 rounded-lg text-xs font-medium uppercase tracking-widest transition-colors cursor-pointer mt-2"
          >
            Sign In
          </button>
        </form>
      </div>
    </main>
  )
}
