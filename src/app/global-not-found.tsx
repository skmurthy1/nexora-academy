import Link from "next/link";
import type { Metadata, Viewport } from "next";
import { siteName } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  title: `404 · Page not found · ${siteName}`,
  description: "The page you asked for does not exist.",
  robots: { index: false, follow: false },
  openGraph: { title: `Page not found · ${siteName}`, description: "The page you asked for does not exist." },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1220" },
  ],
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <div className="grid min-h-screen place-items-center bg-paper px-6 text-center">
          <div>
            <p className="text-sm font-semibold tracking-wider text-brand-600">404</p>
            <h1 className="mt-2 text-2xl font-semibold text-ink">Page not found</h1>
            <p className="mt-2 text-sm text-ink-soft">The page you asked for does not exist.</p>
            <Link href="/en" className="mt-6 inline-block text-sm font-medium text-brand-700 hover:underline">
              Back to home →
            </Link>
          </div>
        </div>
      </body>
    </html>
  );
}
