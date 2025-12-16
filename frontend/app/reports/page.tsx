"use client";

import { useState } from "react";
import ReportsTable from "@/components/ReportsTable";
import { fetchReport } from "@/lib/api";

const pairs = ["XAUUSD", "EURUSD", "NAS100", "GBPUSD", "BTCUSD"];
const periods = ["daily", "weekly", "monthly", "yearly"];

export default function ReportsPage() {
  const [pair, setPair] = useState(pairs[0]);
  const [period, setPeriod] = useState(periods[1]);
  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFetch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      setLoading(true);
      const res = await fetchReport(pair, period);
      setReport(res.data);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Failed to load report.");
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Reports</h1>

      <form
        onSubmit={handleFetch}
        className="flex flex-wrap gap-3 rounded border bg-white p-4 shadow-sm"
      >
        <label className="text-sm font-medium">
          Pair
          <select
            className="ml-2 rounded border border-slate-300 p-2"
            value={pair}
            onChange={(e) => setPair(e.target.value)}
          >
            {pairs.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Period
          <select
            className="ml-2 rounded border border-slate-300 p-2"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >
            {periods.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>

        <button
          type="submit"
          className="rounded bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700 disabled:opacity-60"
          disabled={loading}
        >
          {loading ? "Loading..." : "Generate"}
        </button>
      </form>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <ReportsTable data={report} />
    </div>
  );
}

