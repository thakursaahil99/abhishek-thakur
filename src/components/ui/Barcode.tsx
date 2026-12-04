/** Decorative barcode — deterministic bars from a seed string. */
export default function Barcode({
  seed = "ABHISHEK",
  className = "",
  height = 40,
}: {
  seed?: string;
  className?: string;
  height?: number;
}) {
  const bars: { x: number; w: number }[] = [];
  let x = 0;
  let h = 7;
  for (let i = 0; i < 46; i++) {
    h = (h * 31 + seed.charCodeAt(i % seed.length) + i) % 997;
    const w = (h % 3) + 1;
    if (i % 2 === 0) bars.push({ x, w });
    x += w + 1;
  }
  return (
    <svg
      className={className}
      viewBox={`0 0 ${x} ${height}`}
      preserveAspectRatio="none"
      height={height}
      aria-hidden
      fill="currentColor"
    >
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={0} width={b.w} height={height} />
      ))}
    </svg>
  );
}
