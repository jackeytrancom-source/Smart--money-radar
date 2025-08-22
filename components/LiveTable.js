export default function LiveTable({ title, symbols, ticks, digits=5 }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <span className="badge">WS</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {symbols.map(sym => {
          const t = ticks[sym];
          const price = t?.p != null ? Number(t.p).toFixed(digits) : '—';
          const time = t?.t ? new Date(t.t).toLocaleTimeString() : '';
          return (
            <div key={sym} className="flex items-center justify-between py-2 border-b border-gray-800/80">
              <div className="font-medium">{sym}</div>
              <div className="text-right">
                <div className="value">{price}</div>
                <div className="small">{time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
