// Draws a district outline from GeoJSON (Polygon, MultiPolygon, Feature or
// FeatureCollection) as a small SVG.
function rings(g) {
  if (!g) return [];
  if (g.type === 'FeatureCollection') return g.features.flatMap((f) => rings(f.geometry));
  if (g.type === 'Feature') return rings(g.geometry);
  if (g.type === 'Polygon') return g.coordinates;
  if (g.type === 'MultiPolygon') return g.coordinates.flat();
  return [];
}

export default function DistrictMap({ geo, label, size = 160 }) {
  const all = rings(geo);
  if (!all.length) return null;
  const pts = all.flat();
  const lat0 = pts.reduce((s, p) => s + p[1], 0) / pts.length;
  const k = Math.cos((lat0 * Math.PI) / 180);
  const xs = pts.map((p) => p[0] * k);
  const ys = pts.map((p) => -p[1]);
  const minX = Math.min(...xs), maxX = Math.max(...xs);
  const minY = Math.min(...ys), maxY = Math.max(...ys);
  const w = maxX - minX, h = maxY - minY;
  const pad = Math.max(w, h) * 0.06;
  const d = all
    .map((r) => 'M' + r.map(([x, y]) => `${(x * k).toFixed(5)},${(-y).toFixed(5)}`).join('L') + 'Z')
    .join('');
  return (
    <svg
      className="dmap"
      viewBox={`${minX - pad} ${minY - pad} ${w + pad * 2} ${h + pad * 2}`}
      width={size}
      height={size}
      role="img"
      aria-label={`Map of ${label}`}
    >
      <path d={d} fillRule="evenodd" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
