import Link from "next/link";

const PILLARS = [
  {
    number: "01",
    title: "Signal over noise",
    description:
      "Thoughtful essays, engineering notes, and personal perspectives without algorithm-driven outrage.",
  },
  {
    number: "02",
    title: "Built for writers",
    description:
      "Publish ideas directly and connect with curious readers—no prior audience or newsletter required.",
  },
  {
    number: "03",
    title: "Shared understanding",
    description:
      "Every story adds another lens so readers and creators can learn from real experience.",
  },
];

export default function About() {
  return (
    <>
    <main className="flex flex-1 items-center bg-(--bg-primary)">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:gap-14 lg:px-12">
        {/* Left Editorial Story */}
        <section
          aria-labelledby="about-heading"
          className="flex flex-col items-start lg:col-span-7"
        >
          <h1
            id="about-heading"
            className="text-5xl font-normal leading-[1.04] tracking-tight text-(--text-primary) sm:text-6xl lg:text-7xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Everyone has a <br />
            story to tell
          </h1>

          <p
            className="mt-8 max-w-2xl text-lg font-normal leading-relaxed text-(--text-primary) sm:text-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            CreatorHub is a home for human stories and ideas. Here, anyone can
            share knowledge and wisdom with the world—without having to build a
            mailing list or a following first. The internet is noisy and chaotic;
            CreatorHub is quiet yet full of insight. It&apos;s simple,
            beautiful, collaborative, and helps you find the right readers for
            whatever you have to say.
          </p>

          <blockquote
            className="mt-8 max-w-2xl bg-(--bg-elevated) px-2 py-1.5 text-lg font-normal leading-snug text-(--text-primary) sm:text-xl"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Ultimately, our goal is to deepen our collective understanding of the
            world through the power of writing.
          </blockquote>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/blogs"
              className="inline-flex items-center justify-center rounded-full bg-(--btn-primary-bg) px-7 py-2.5 text-sm font-medium text-(--text-inverse) transition-colors hover:bg-(--btn-primary-hover)"
            >
              Start reading
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full border border-(--border-subtle) px-7 py-2.5 text-sm font-medium text-(--text-primary) transition-colors hover:border-(--text-primary)"
            >
              Open Dashboard
            </Link>
          </div>
        </section>

        {/* Right Side: Editorial Principles & Snapshot */}
        <aside
          aria-label="CreatorHub Principles"
          className="flex flex-col justify-between rounded-2xl border border-(--border-subtle) bg-(--bg-elevated) p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-(--accent-green)">
              Why CreatorHub
            </p>
            <h2
              className="mt-2 text-2xl font-normal text-(--text-primary) sm:text-3xl"
              style={{ fontFamily: "var(--font-serif)" }}
            >
              Space to think clearly
            </h2>

            <ul className="mt-6 divide-y divide-(--border-subtle)">
              {PILLARS.map((pillar) => (
                <li key={pillar.number} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-(--text-secondary)">
                      {pillar.number}
                    </span>
                    <h3 className="text-base font-medium text-(--text-primary)">
                      {pillar.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 pl-7 text-sm leading-relaxed text-(--text-secondary)">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          
        </aside>
      </div>
    </main>
    </>
  )
}
