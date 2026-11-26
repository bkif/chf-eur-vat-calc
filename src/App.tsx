import { useState } from "react";
import { computeVat } from "./utils/taxMath";

export default function App() {
  const [net, setNet] = useState(1000);
  const [rate, setRate] = useState(8.1);
  const { vat, gross } = computeVat(net, rate);

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-xl font-bold text-white">CHF / EUR VAT Calculator</h1>
      <div className="mt-4 space-y-4 rounded-xl border border-white/10 bg-slate-900 p-5 text-sm">
        <label className="block">
          Net Amount
          <input
            type="number"
            value={net}
            onChange={(e) => setNet(Number(e.target.value))}
            className="mt-1 w-full rounded bg-slate-950 px-3 py-2 text-white"
          />
        </label>
        <label className="block">
          VAT Rate (%)
          <select
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="mt-1 w-full rounded bg-slate-950 px-3 py-2 text-white"
          >
            <option value={8.1}>CH Standard (8.1%)</option>
            <option value={2.6}>CH Reduced (2.6%)</option>
            <option value={3.8}>CH Lodging (3.8%)</option>
            <option value={20}>EU Standard (20.0%)</option>
          </select>
        </label>
        <div className="border-t border-white/10 pt-3 font-mono">
          <div>VAT: {vat.toFixed(2)}</div>
          <div className="text-lg font-bold text-emerald-400">Gross: {gross.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}
