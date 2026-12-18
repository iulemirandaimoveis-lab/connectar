/** Marca nominativa: o “co” compartilhado com a Connecta Pay. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display text-[1.375rem] font-bold leading-none tracking-[-0.04em] ${className}`}
      style={{ fontVariationSettings: '"wdth" 88, "opsz" 32' }}
    >
      <span className="text-amber">co</span>nnectar
    </span>
  );
}
