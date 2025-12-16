"use client";

import { useState } from "react";
import Checklist from "./Checklist";
import { createTrade } from "@/lib/api";

const pairs = ["XAUUSD", "EURUSD", "NAS100", "GBPUSD", "BTCUSD"];
const results = [
  { label: "Win", value: "WIN" },
  { label: "Loss", value: "LOSS" },
  { label: "Break-even", value: "BE" },
];

export default function TradeForm() {
  const [pair, setPair] = useState(pairs[0]);
  const [bias, setBias] = useState<"BUY" | "SELL">("BUY");
  const [result, setResult] = useState("WIN");
  const [checklist, setChecklist] = useState({
    mtf_analysis: false,
    ltf_confirmation: false,
    mss: false,
    choch: false,
    candle_confirmation: false,
  });
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleChecklistChange = (key: string, value: boolean) => {
    setChecklist((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);

    if (!pair || !bias || !result) {
      setError("All required fields must be filled.");
      return;
    }

    const formData = new FormData();
    formData.append("pair", pair);
    formData.append("bias", bias);
    formData.append("result", result);
    Object.entries(checklist).forEach(([key, value]) =>
      formData.append(key, String(value))
    );
    if (screenshot) {
      formData.append("screenshot", screenshot);
    }

    try {
      setSubmitting(true);
      await createTrade(formData);
      setMessage("Trade logged successfully.");
      setScreenshot(null);
    } catch (err: any) {
      setError(err?.response?.data?.detail || "Failed to log trade.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded border bg-white p-6 shadow-sm"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-sm font-medium">
          Trading pair
          <select
            className="mt-1 w-full rounded border border-slate-300 p-2"
            value={pair}
            onChange={(e) => setPair(e.target.value)}
            required
          >
            {pairs.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm font-medium">
          1H bias
          <select
            className="mt-1 w-full rounded border border-slate-300 p-2"
            value={bias}
            onChange={(e) => setBias(e.target.value as "BUY" | "SELL")}
            required
          >
            <option value="BUY">Buy</option>
            <option value="SELL">Sell</option>
          </select>
        </label>
      </div>

      <Checklist values={checklist} onChange={handleChecklistChange} />

      <div className="grid gap-4 md:grid-cols-2">
        <label className="space-y-1 text-sm font-medium">
          Trade result
          <select
            className="mt-1 w-full rounded border border-slate-300 p-2"
            value={result}
            onChange={(e) => setResult(e.target.value)}
            required
          >
            {results.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-1 text-sm font-medium">
          Pre-trade screenshot
          <input
            type="file"
            accept="image/*"
            className="mt-1 block w-full text-sm"
            onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="rounded bg-blue-600 px-4 py-2 text-white shadow hover:bg-blue-700 disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit"}
      </button>

      {message && <p className="text-sm text-green-600">{message}</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  );
}

