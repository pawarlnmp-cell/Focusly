import Link from "next/link";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      <HeroGlow />

      <header className="relative z-10 px-6 py-6 sm:px-10">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Focusly
        </span>
      </header>

      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-24 text-center sm:px-10">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl">
          Focus on what matters.
          <span className="block text-accent">Let the rest fade away.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          Plan your day, silence distractions, and finish meaningful work — one
          focused session at a time.
        </p>

        <Link
          href="/get-started"
          className="mt-10 inline-flex h-12 min-w-[180px] items-center justify-center rounded-full bg-accent px-8 text-base font-medium text-white shadow-lg shadow-teal-900/15 transition-colors hover:bg-accent-hover"
        >
          Get Started
        </Link>
      </main>
    </div>
  );
}

function HeroGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-teal-200/40 blur-3xl"
    />
  );
}
