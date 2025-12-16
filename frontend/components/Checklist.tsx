type ChecklistProps = {
  values: Record<string, boolean>;
  onChange: (key: string, value: boolean) => void;
};

const items: { key: string; label: string }[] = [
  { key: "mtf_analysis", label: "Multi-timeframe analysis" },
  { key: "ltf_confirmation", label: "Lower timeframe confirmation" },
  { key: "mss", label: "MSS" },
  { key: "choch", label: "CHoCH" },
  { key: "candle_confirmation", label: "Candle confirmation" },
];

export default function Checklist({ values, onChange }: ChecklistProps) {
  return (
    <div className="space-y-2 rounded border bg-white p-4 shadow-sm">
      <p className="text-sm font-semibold">Confirmation Checklist</p>
      {items.map((item) => (
        <label key={item.key} className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-slate-300"
            checked={values[item.key]}
            onChange={(e) => onChange(item.key, e.target.checked)}
          />
          {item.label}
        </label>
      ))}
    </div>
  );
}

