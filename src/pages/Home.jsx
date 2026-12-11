import Contact from './Contact'

export default function Home() {
  return (
    <main>
      <section className="h-[80vh] flex items-center justify-center relative overflow-hidden">
        <img src="https://i.pinimg.com/1200x/8f/de/ed/8fdeedd7a76d6be11c4d2cc35d2fdcf6.jpg" alt="" className="absolute inset-0 w-full h-full object-cover"/>
        <div className="absolute inset-0 bg-black/40"/>
        <div className="relative text-center text-white">
          <p className="uppercase tracking-[0.3em] text-sm mb-4">New Collection</p>
          <h1 className="font-serif text-6xl md:text-8xl mb-6">AURA</h1>
          <p className="max-w-md mx-auto mb-8">Premium dresses crafted for the modern woman. Timeless elegance, effortless style.</p>
          <a href="/products" className="inline-block bg-white text-stone-900 px-8 py-3 uppercase tracking-wide text-sm">Shop Now</a>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="text-center mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-2">
            Curated Selection
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 tracking-tight">
            Featured
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 lg:gap-8">
          {['Evening Gown', 'Silk Midi', 'Linen Wrap'].map((n, i) => (
            <div
              key={i}
              className="group flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md hover:border-stone-300 transition-all duration-200"
            >
              <div className="aspect-[4/5] bg-[#faf7f2] border-b border-stone-100 overflow-hidden">
                <img
                  src={`https://picsum.photos/seed/dress${i}/600/800`}
                  alt={n}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4 sm:p-5 flex items-baseline justify-between gap-3">
                <h3 className="font-serif text-base sm:text-lg text-stone-900 leading-snug group-hover:text-stone-700 transition-colors">
                  {n}
                </h3>
                <p className="text-sm font-medium text-stone-600 tabular-nums shrink-0">
                  $189.00
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  )
}
