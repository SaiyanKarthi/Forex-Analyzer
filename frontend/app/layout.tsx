import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Trading Journal",
  description: "Rule-based trading journal and backtester",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <header className="bg-white shadow">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
            <Link href="/" className="text-xl font-semibold">
              Trading Journal
            </Link>
            <nav className="flex gap-4 text-sm font-medium">
              <Link href="/trade" className="hover:text-blue-600">
                Log Trade
              </Link>
              <Link href="/reports" className="hover:text-blue-600">
                Reports
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
      </body>
    </html>
  );
}

