// Technology visuals for the About Us page, drawn in SVG (no stock imagery).

// Global outlook: India linked to each region of operation, on a faint dot grid.
export function GlobalNetwork({ regions }) {
  const home = regions.find((r) => r.home);
  const dots = [];
  for (let x = 20; x < 1000; x += 28) for (let y = 20; y < 420; y += 28) dots.push([x, y]);

  return (
    <svg viewBox="0 0 1000 420" className="h-auto w-full" role="img" aria-label={`Regions of operation: ${regions.map((r) => r.name).join(", ")}`}>
      {dots.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" fill="#ffffff" fillOpacity="0.12" />)}
      {regions.filter((r) => !r.home).map((r) => {
        const mx = (home.x + r.x) / 2;
        const my = Math.min(home.y, r.y) - Math.abs(home.x - r.x) * 0.28 - 20;
        return (
          <path key={r.name} d={`M ${home.x} ${home.y} Q ${mx} ${my} ${r.x} ${r.y}`} fill="none" stroke="#38bdf8" strokeOpacity="0.7" strokeWidth="1.6" strokeDasharray="5 6" />
        );
      })}
      {regions.map((r) => (
        <g key={r.name}>
          <circle cx={r.x} cy={r.y} r={r.home ? 16 : 11} fill="#38bdf8" fillOpacity="0.18" />
          <circle cx={r.x} cy={r.y} r={r.home ? 6.5 : 5} fill={r.home ? "#ffffff" : "#38bdf8"} />
          <text x={r.x} y={r.y + (r.home ? 36 : 30)} textAnchor="middle" fill="#e0f2fe" fontSize="15" fontWeight="600" fontFamily="Manrope, sans-serif">{r.name}</text>
        </g>
      ))}
    </svg>
  );
}
