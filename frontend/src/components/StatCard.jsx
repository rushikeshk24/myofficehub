export default function StatCard({ label, value, change, hint }) {
  const isPositive = change >= 0;

  return (
    <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/60 p-4 shadow-lg shadow-slate-950/40">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <div className="mt-3 flex items-end justify-between">
        <p className="text-2xl font-semibold text-slate-50 tabular-nums">{value}</p>
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-medium ${
            isPositive
              ? 'bg-emerald-500/10 text-emerald-400 ring-1 ring-emerald-500/20'
              : 'bg-rose-500/10 text-rose-400 ring-1 ring-rose-500/20'
          }`}
        >
          {isPositive ? '▲' : '▼'} {Math.abs(change)}%
        </span>
      </div>
      {hint && <p className="mt-2 text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}

