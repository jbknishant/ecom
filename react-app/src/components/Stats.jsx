const STATS = [
  { val: '50K+',   lbl: 'Happy Customers' },
  { val: '1,200+', lbl: 'Products'        },
  { val: '180+',   lbl: 'Trusted Vendors' },
  { val: '4.9 ★',  lbl: 'Average Rating'  },
];

export default function Stats() {
  return (
    <div className="stats-band" aria-label="Key metrics">
      <div className="container">
        <div className="stats-grid">
          {STATS.map(s => (
            <div key={s.lbl}>
              <div className="stat-val">{s.val}</div>
              <div className="stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
