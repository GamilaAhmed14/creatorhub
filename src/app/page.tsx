import Link from "next/link";

export default function Home() {
  return (
   <>
   <main className="relative flex flex-1 items-center overflow-hidden bg-(--bg-primary)">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-8 md:py-20 lg:grid-cols-12 lg:px-12">
        {/* Left Editorial Copy */}
        <section
          aria-labelledby="hero-heading"
          className="z-10 flex flex-col items-start lg:col-span-7"
        >
          <h1
            id="hero-heading"
            className="text-5xl font-normal leading-[1.02] tracking-tight text-(--text-primary) sm:text-7xl lg:text-[5.5rem]"
            style={{ fontFamily: "var(--font-serif)" }}
          >
            Human <br />
            stories &amp; ideas
          </h1>

          <p className="mt-6 max-w-md text-lg font-normal leading-relaxed text-(--text-primary) sm:text-xl">
            A place to read, write, and deepen your understanding
          </p>

          <div className="mt-10">
            <Link
              href="/blogs"
              className="inline-flex items-center justify-center rounded-full bg-(--btn-primary-bg) px-9 py-3 text-base font-medium text-(--text-inverse) transition-colors hover:bg-(--btn-primary-hover)"
            >
              Start reading
            </Link>
          </div>
        </section>

        {/* Right Editorial Artwork (Medium-inspired geometric & botanical SVG) */}
        <aside
          aria-hidden="true"
          className="relative flex items-center justify-center lg:col-span-5 lg:justify-end"
        >
          <svg
            viewBox="0 0 420 460"
            className="h-auto w-full max-w-85 sm:max-w-100 lg:max-w-110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top Green Botanical Flower */}
            <g transform="translate(170, 90)">
              <circle cx="0" cy="-42" r="34" fill="var(--accent-green)" />
              <circle cx="40" cy="-13" r="34" fill="var(--accent-green)" />
              <circle cx="25" cy="34" r="34" fill="var(--accent-green)" />
              <circle cx="-25" cy="34" r="34" fill="var(--accent-green)" />
              <circle cx="-40" cy="-13" r="34" fill="var(--accent-green)" />
              <circle cx="0" cy="0" r="16" fill="var(--bg-primary)" />
            </g>

            {/* Geometric Drafting Lines */}
            <line
              x1="265"
              y1="30"
              x2="410"
              y2="175"
              stroke="var(--text-primary)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <line
              x1="330"
              y1="20"
              x2="330"
              y2="210"
              stroke="var(--text-primary)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
            <path
              d="M270 145 A 85 85 0 0 1 405 110"
              stroke="var(--text-primary)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />

            {/* Bottom Right Green Canvas Block */}
            <rect
              x="195"
              y="225"
              width="225"
              height="225"
              fill="var(--accent-green-dark)"
            />

            {/* Silhouette Hand & Stylus */}
            <path
              d="M150 385 C175 365, 215 340, 255 335 L315 320 C330 317, 342 328, 335 340 L290 365 L345 362 C358 362, 362 376, 348 382 L288 395 L330 400 C342 402, 342 415, 328 418 L265 422 C230 425, 195 435, 165 450 Z"
              fill="var(--bg-primary)"
            />
            {/* Pen / Stylus */}
            <line
              x1="255"
              y1="355"
              x2="385"
              y2="295"
              stroke="var(--bg-primary)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Decorative Sparkles */}
            <circle cx="145" cy="260" r="2.5" fill="var(--text-primary)" />
            <circle cx="168" cy="315" r="2" fill="var(--text-primary)" />
            <circle cx="365" cy="260" r="3" fill="var(--text-primary)" />
            <circle cx="385" cy="395" r="2.5" fill="var(--text-primary)" />
          </svg>
        </aside>
      </div>
    </main>
   </>
  );
}
