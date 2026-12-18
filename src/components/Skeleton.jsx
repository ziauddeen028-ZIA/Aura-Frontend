export function SkeletonBlock({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`skeleton-shimmer rounded ${className}`}
    />
  )
}

export function ProductCardSkeleton({
  showButton = true,
  aspectClass = 'aspect-[4/5]',
}) {
  return (
    <div className="flex flex-col bg-white border border-stone-200 rounded-xl overflow-hidden shadow-xs">
      <SkeletonBlock className={`${aspectClass} w-full rounded-none`} />
      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <SkeletonBlock className="h-4 w-3/4" />
          <SkeletonBlock className="h-4 w-1/3" />
        </div>
        {showButton && <SkeletonBlock className="h-9 w-full rounded-lg" />}
      </div>
    </div>
  )
}

export function ProductGridSkeleton({
  count = 8,
  gridClass = 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6',
  showButton = true,
  aspectClass = 'aspect-[4/5]',
}) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading products"
      className={gridClass}
    >
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton
          key={i}
          showButton={showButton}
          aspectClass={aspectClass}
        />
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <main
      role="status"
      aria-busy="true"
      aria-label="Loading product details"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="md:col-span-6 w-full max-w-md mx-auto md:max-w-none bg-white border border-stone-200 rounded-xl p-3 shadow-xs">
          <SkeletonBlock className="aspect-[4/5] w-full rounded-lg" />
        </div>

        <div className="md:col-span-6 bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8 space-y-6">
          <div className="space-y-3">
            <SkeletonBlock className="h-3 w-28" />
            <SkeletonBlock className="h-9 w-2/3" />
            <SkeletonBlock className="h-7 w-24" />
          </div>

          <div className="border-t border-stone-200 pt-5 space-y-2">
            <SkeletonBlock className="h-4 w-full" />
            <SkeletonBlock className="h-4 w-5/6" />
          </div>

          <div className="space-y-2.5">
            <SkeletonBlock className="h-3 w-12" />
            <div className="flex gap-2">
              <SkeletonBlock className="h-9 w-12 rounded-lg" />
              <SkeletonBlock className="h-9 w-12 rounded-lg" />
              <SkeletonBlock className="h-9 w-12 rounded-lg" />
            </div>
          </div>

          <div className="space-y-2.5">
            <SkeletonBlock className="h-3 w-14" />
            <div className="flex gap-2">
              <SkeletonBlock className="h-9 w-16 rounded-lg" />
              <SkeletonBlock className="h-9 w-16 rounded-lg" />
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200 flex items-end gap-3">
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3 w-8" />
              <SkeletonBlock className="h-11 w-24 rounded-lg" />
            </div>
            <SkeletonBlock className="h-11 flex-1 rounded-lg" />
          </div>
        </div>
      </div>
    </main>
  )
}

export function AdminDashboardSkeleton() {
  return (
    <div role="status" aria-busy="true" aria-label="Loading dashboard">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-10">
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="bg-white border border-stone-200 rounded-xl shadow-xs p-5 sm:p-6 space-y-3"
          >
            <SkeletonBlock className="h-3 w-20" />
            <SkeletonBlock className="h-8 w-14" />
          </div>
        ))}
      </div>

      <div className="bg-white border border-stone-200 rounded-xl shadow-xs overflow-hidden mb-10">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <SkeletonBlock className="h-6 w-24" />
          <SkeletonBlock className="h-4 w-16" />
        </div>
        <div className="divide-y divide-stone-100">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className="px-5 py-4 flex items-center justify-between gap-4"
            >
              <SkeletonBlock className="h-4 w-44" />
              <div className="flex items-center gap-3">
                <SkeletonBlock className="h-4 w-16" />
                <SkeletonBlock className="h-7 w-14 rounded-md" />
                <SkeletonBlock className="h-7 w-16 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-xl shadow-xs overflow-hidden">
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between">
          <SkeletonBlock className="h-6 w-24" />
          <SkeletonBlock className="h-4 w-20" />
        </div>
        <div className="divide-y divide-stone-100">
          {[0, 1, 2].map(i => (
            <div key={i} className="px-5 py-4 space-y-2">
              <SkeletonBlock className="h-4 w-48" />
              <SkeletonBlock className="h-4 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export function AdminEditSkeleton() {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="Loading product form"
      className="bg-white border border-stone-200 rounded-xl shadow-xs p-6 sm:p-8 space-y-8"
    >
      <div className="space-y-4">
        <SkeletonBlock className="h-6 w-36" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SkeletonBlock className="h-11 w-full rounded-lg" />
          <SkeletonBlock className="h-11 w-full rounded-lg" />
        </div>
        <SkeletonBlock className="h-28 w-full rounded-lg" />
      </div>

      <div className="space-y-4">
        <SkeletonBlock className="h-6 w-24" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SkeletonBlock className="h-11 w-full rounded-lg" />
          <SkeletonBlock className="h-11 w-full rounded-lg" />
        </div>
      </div>

      <div className="pt-5 border-t border-stone-200 flex justify-end gap-3">
        <SkeletonBlock className="h-11 w-24 rounded-lg" />
        <SkeletonBlock className="h-11 w-28 rounded-lg" />
      </div>
    </section>
  )
}

export function CartSkeleton() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label="Loading cart"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      <div className="lg:col-span-8 space-y-4">
        {[0, 1].map(i => (
          <div
            key={i}
            className="bg-white border border-stone-200 rounded-xl p-4 sm:p-5 flex gap-4 sm:gap-5 items-start"
          >
            <SkeletonBlock className="w-20 h-26 sm:w-24 sm:h-32 shrink-0 rounded-lg" />
            <div className="flex-1 space-y-3">
              <div className="flex justify-between gap-4">
                <SkeletonBlock className="h-5 w-44" />
                <SkeletonBlock className="h-5 w-16" />
              </div>
              <SkeletonBlock className="h-3 w-24" />
              <div className="pt-3 border-t border-stone-100 flex justify-between">
                <SkeletonBlock className="h-4 w-28" />
                <SkeletonBlock className="h-7 w-16 rounded-md" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="lg:col-span-4 bg-white border border-stone-200 rounded-xl shadow-sm p-6 space-y-4">
        <SkeletonBlock className="h-6 w-36" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-4 w-full" />
        <SkeletonBlock className="h-8 w-full" />
        <SkeletonBlock className="h-11 w-full rounded-lg" />
        <SkeletonBlock className="h-11 w-full rounded-lg" />
      </div>
    </div>
  )
}
