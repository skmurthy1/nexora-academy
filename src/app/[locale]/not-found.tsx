import Link from "next/link";

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 py-20 text-center">
      <div>
        <p className="text-sm font-semibold tracking-wider text-brand-600">404</p>
        <h1 className="mt-2 text-2xl font-semibold text-ink">Page not found</h1>
        <p className="mt-2 text-sm text-ink-soft">The page you asked for does not exist. Try the curriculum or contact us.</p>
        <Link href="/en" className="mt-6 inline-block text-sm font-medium text-brand-700 hover:underline">
          Back to home →
        </Link>
      </div>
    </div>
  );
}
