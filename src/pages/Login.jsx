export default function Login() {
  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <h1 className="font-serif text-4xl mb-8 text-center">Login</h1>
      <form className="space-y-4">
        <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input type="password" placeholder="Password" className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <button className="w-full bg-stone-900 text-white py-3 uppercase tracking-wide text-sm">Sign In</button>
      </form>
      <p className="text-center text-sm text-stone-500 mt-6">No account? <a href="/signup" className="underline">Sign up</a></p>
    </main>
  )
}
