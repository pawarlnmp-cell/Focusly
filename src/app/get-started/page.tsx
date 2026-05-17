import Link from "next/link";

export default function GetStartedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Welcome to Focusly
      </h1>
      <p className="mt-4 max-w-md text-muted">
        You&apos;re ready to start your first focused session. More features
        coming soon.
      </p>
      <Link
        href="/"
        className="mt-8 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
      >
        ← Back to home
      </Link>
    </div>
  );
}
