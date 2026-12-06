import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Help", href: "/help" },
  { label: "Status", href: "/status" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blogs" },
  { label: "Privacy", href: "/privacy" },
  { label: "Rules", href: "/rules" },
  { label: "Terms", href: "/terms" },
  { label: "Text to speech", href: "/accessibility" },
];

export default function Footer() {
  return (
   <>
   <footer className="w-full border-t border-(--border-subtle) bg-(--bg-primary) absolute bottom-0">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-8 lg:px-12">
        <nav aria-label="Footer Navigation">
          <ul className="flex flex-wrap items-center justify-start gap-x-5 gap-y-2 text-xs text-(--text-secondary) sm:justify-center">
            {FOOTER_LINKS.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-(--text-primary)"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
   </>
  )
}
