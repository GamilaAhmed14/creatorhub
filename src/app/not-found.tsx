import Link from "next/link";


export default function NotFound() {
  return (
    <>
    <main className="flex flex-1 items-center justify-center bg-(--bg-primary) px-4 py-20 sm:px-8">
      <section
        aria-labelledby="not-found-title"
        className="mx-auto flex max-w-xl flex-col items-center text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-(--text-secondary)">
          Page not found
        </p>

        <h1
          id="not-found-title"
          className="mt-4 text-6xl font-normal tracking-tight text-(--text-primary) sm:text-8xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          404
        </h1>

        <h2
          className="mt-4 text-2xl font-normal text-(--text-primary) sm:text-3xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          Out of nothing, something.
        </h2>

        <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
          You can find (just about) anything on CreatorHub — apparently even a
          page that doesn&apos;t exist. Maybe these stories will take you
          somewhere new?
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-(--btn-primary-bg) px-7 py-2.5 text-sm font-medium text-(--text-inverse) transition-colors hover:bg-(--btn-primary-hover)"
          >
            Back to Home
          </Link>
          <Link
            href="/blogs"
            className="inline-flex items-center justify-center rounded-full border border-(--border-subtle) px-7 py-2.5 text-sm font-medium text-(--text-primary) transition-colors hover:border-(--text-primary)"
          >
            Explore Blogs
          </Link>
        </div>
      </section>
    </main>
        </>
  )
}
