import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-stone-200 text-stone-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
        <div>
          <Link
            to="/"
            className="text-2xl font-serif tracking-widest text-stone-900"
          >
            AURA
          </Link>
          <p className="text-sm text-stone-500 leading-relaxed max-w-xs mt-3">
            Timeless dresses crafted for the modern woman. Effortless
            silhouettes in refined natural fabrics.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-medium uppercase tracking-wider text-stone-900 mb-3.5">
            Quick Links
          </h2>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link
                to="/"
                className="text-stone-600 hover:text-stone-900 transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="text-stone-600 hover:text-stone-900 transition-colors"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-stone-600 hover:text-stone-900 transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/login"
                className="text-stone-600 hover:text-stone-900 transition-colors"
              >
                Login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-medium uppercase tracking-wider text-stone-900 mb-3.5">
            Customer Support
          </h2>
          <ul className="space-y-2.5 text-sm text-stone-600">
            <li>concierge@auradress.com</li>
            <li>+1 (555) 234-5678</li>
            <li>Mon – Fri, 9:00 AM – 6:00 PM</li>
            <li className="text-stone-500">San Francisco, CA</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-medium uppercase tracking-wider text-stone-900 mb-3.5">
            Follow Us
          </h2>
          <p className="text-sm text-stone-500 mb-4">
            New arrivals, lookbooks, and private previews.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#instagram"
              aria-label="AURA on Instagram"
              className="p-2.5 rounded-lg border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-900 transition-colors"
            >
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
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            <a
              href="#facebook"
              aria-label="AURA on Facebook"
              className="p-2.5 rounded-lg border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-900 transition-colors"
            >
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
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            <a
              href="#pinterest"
              aria-label="AURA on Pinterest"
              className="p-2.5 rounded-lg border border-stone-200 text-stone-600 hover:text-stone-900 hover:border-stone-900 transition-colors"
            >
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
                <circle cx="12" cy="12" r="10" />
                <path d="M8 20l4-9" />
                <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-stone-200 bg-[#faf7f2]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-500">
          <p>© 2026 AURA. All rights reserved.</p>
          <p>Crafted with timeless elegance.</p>
        </div>
      </div>
    </footer>
  )
}
