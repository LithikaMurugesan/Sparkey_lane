import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-brand-black px-6 text-center text-brand-white">
      <p className="font-body text-xs uppercase tracking-[0.3em] text-brand-gold">
        404 — Page Not Found
      </p>

      <h1 className="mt-5 font-heading text-4xl text-brand-white sm:text-5xl">
        This page doesn&apos;t exist
      </h1>

      <p className="mx-auto mt-5 max-w-md font-body text-sm leading-7 text-brand-muted">
        The page you&apos;re looking for may have been moved or the link may be
        incorrect.
      </p>

      <Link
        to="/"
        className="mt-8 inline-flex items-center rounded-lg bg-brand-gold px-6 py-3 font-body text-sm font-medium text-brand-black transition hover:bg-brand-soft-gold"
      >
        Back to Home
      </Link>
    </main>
  );
}

export default NotFound;
