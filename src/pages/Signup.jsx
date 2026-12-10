export default function Signup() {
  return (
    <main className="max-w-md mx-auto px-6 py-20">
      <h1 className="font-serif text-4xl mb-8 text-center">Sign Up</h1>
      <form className="space-y-4">
        <input placeholder="Full Name" className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input type="email" placeholder="Email" className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <input type="password" placeholder="Password" className="w-full px-4 py-3 border border-stone-300 rounded"/>
        <button className="w-full bg-stone-900 text-white py-3 uppercase tracking-wide text-sm">Create Account</button>
      </form>
      <p className="text-center text-sm text-stone-500 mt-6">Already have an account? <a href="/login" className="underline">Login</a></p>
    </main>
  )
}
