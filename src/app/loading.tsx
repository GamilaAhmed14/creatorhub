

export default function loading() {
  return (
    <>
    <main
      aria-busy="true"
      aria-label="Loading page content"
      className="flex flex-1 items-center bg-(--bg-primary)"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:px-12">
        {/* Left Hero Skeleton */}
        <section className="flex flex-col items-start lg:col-span-7">
          {/* Headline Skeleton */}
          <div className="h-12 w-3/4 animate-pulse rounded-md bg-(--bg-skeleton) sm:h-16 lg:h-20" />
          <div className="mt-3 h-12 w-full max-w-lg animate-pulse rounded-md bg-(--bg-skeleton) sm:h-16 lg:h-20" />

          {/* Subtitle Skeleton */}
          <div className="mt-8 h-5 w-4/5 max-w-md animate-pulse rounded bg-(--bg-skeleton)" />
          <div className="mt-2 h-5 w-2/3 max-w-xs animate-pulse rounded bg-(--bg-skeleton)" />

          {/* CTA Button Skeleton */}
          <div className="mt-10 h-12 w-40 animate-pulse rounded-full bg-(--bg-skeleton)" />
        </section>

        {/* Right Artwork Skeleton */}
        <aside className="flex items-center justify-center lg:col-span-5 lg:justify-end">
          <div className="aspect-square w-full max-w-85 animate-pulse rounded-2xl bg-(--bg-skeleton) sm:max-w-100" />
        </aside>
      </div>
    </main>
    </>
  )
}
