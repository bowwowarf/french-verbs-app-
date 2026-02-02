export default function ProgressBar({ known = 0, unknown = 0, total = 0 }) {
  const remaining = total - known - unknown;
  const knownPct = total > 0 ? (known / total) * 100 : 0;
  const unknownPct = total > 0 ? (unknown / total) * 100 : 0;

  return (
    <div>
      <div className="flex justify-between text-xs text-text-secondary mb-1.5">
        <span className="text-known font-medium">{known} known</span>
        <span>{remaining} remaining</span>
        <span className="text-unknown font-medium">{unknown} review</span>
      </div>
      <div className="h-2.5 bg-muted rounded-full overflow-hidden flex">
        {knownPct > 0 && (
          <div
            className="bg-known transition-all duration-300"
            style={{ width: `${knownPct}%` }}
          />
        )}
        {unknownPct > 0 && (
          <div
            className="bg-unknown transition-all duration-300"
            style={{ width: `${unknownPct}%` }}
          />
        )}
      </div>
    </div>
  );
}
