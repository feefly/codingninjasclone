export function Rating({ value }: { value: number }) {
  const stars = Array.from({ length: 5 }).map((_, i) => i + 1);
  return (
    <div className="inline-flex items-center gap-0.5">
      {stars.map((i) => (
        <span key={i} aria-hidden className={i <= Math.round(value) ? "text-orange-500" : "text-black/30"}>★</span>
      ))}
      <span className="ml-1 text-xs text-black/60">{value.toFixed(1)}</span>
    </div>
  );
}


