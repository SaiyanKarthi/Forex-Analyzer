type ReportData = {
  pair: string;
  period: string;
  total_trades: number;
  wins: number;
  losses: number;
  win_rate: number;
  wrong_trades: number;
};

export default function ReportsTable({ data }: { data: ReportData | null }) {
  if (!data) {
    return (
      <div className="rounded border border-dashed border-slate-300 bg-white p-4 text-sm text-slate-500">
        Select a pair and period to view results.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded border bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200 text-sm">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-2 text-left font-semibold text-slate-700">
              Metric
            </th>
            <th className="px-4 py-2 text-left font-semibold text-slate-700">
              Value
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          <tr>
            <td className="px-4 py-2">Pair</td>
            <td className="px-4 py-2">{data.pair}</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Period</td>
            <td className="px-4 py-2 capitalize">{data.period}</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Total trades</td>
            <td className="px-4 py-2">{data.total_trades}</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Wins</td>
            <td className="px-4 py-2">{data.wins}</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Losses</td>
            <td className="px-4 py-2">{data.losses}</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Win rate</td>
            <td className="px-4 py-2">{data.win_rate}%</td>
          </tr>
          <tr>
            <td className="px-4 py-2">Wrong trades</td>
            <td className="px-4 py-2">{data.wrong_trades}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

