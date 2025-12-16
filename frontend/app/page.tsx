import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-bold">Trading Journal</h1>
      <p className="text-slate-700">
        Log trades, enforce checklist discipline, and review performance.
      </p>
      <div className="flex gap-3">
        <Link
          href="/trade"
          className="rounded bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700"
        >
          Log a Trade
        </Link>
        <Link
          href="/reports"
          className="rounded border border-blue-600 px-4 py-2 text-blue-600 hover:bg-blue-50"
        >
          View Reports
        </Link>
      </div>
    </div>
  );
}

