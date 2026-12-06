import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Blogs", href: "/blog" },
  { label: "Dashboard", href: "/dashboard" },
];
export default function Headers() {
  return (
   <>
   <header className="w-full border-b border-(--border-subtle) bg-(--bg-primary)">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8 lg:px-12">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl"
          style={{ fontFamily: "var(--font-serif)" }}
        >
          CreatorHub
        </Link>

        {/* Semantic Primary Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="order-3 flex w-full items-center justify-between border-t border-(--border-subtle) pt-3 sm:order-2 sm:w-auto sm:justify-end sm:gap-6 sm:border-none sm:pt-0"
        >
          <ul className="flex items-center gap-5 sm:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm font-normal text-(--text-primary) transition-opacity hover:opacity-75"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Primary Action Pill */}
        <div className="order-2 sm:order-3">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center rounded-full bg-(--btn-primary-bg) px-4 py-2 text-sm font-medium text-(--text-inverse) transition-colors hover:bg-(--btn-primary-hover)"
          >
            Get started
          </Link>
        </div>
      </div>
    </header>
   </>
  )
}
