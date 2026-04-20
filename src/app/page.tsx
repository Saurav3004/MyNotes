import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[64px_64px]" />

      <div className="relative z-10 flex flex-col items-center gap-10">
        <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
          <svg
            className="w-5 h-5 text-white/60"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125"
            />
          </svg>
        </div>

        <div className="text-center space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight text-white">
            Welcome to MyNotes
          </h1>
          <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
            A quiet place for your thoughts. Simple, fast, private.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
          <Link
            href="/login"
            className="flex-1 text-center px-5 py-2.5 bg-white text-neutral-950 text-sm font-medium rounded-lg hover:bg-neutral-100 transition-colors"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="flex-1 text-center px-5 py-2.5 bg-white/5 border border-white/10 text-neutral-300 text-sm font-medium rounded-lg hover:bg-white/10 hover:text-white transition-colors"
          >
            Register
          </Link>
        </div>

        <p className="text-xs text-neutral-700">
          No clutter. No distractions. Just notes.
        </p>
      </div>
    </main>
  );
}