interface ProgressBarProps {
  value: number;
  label?: string;
  className?: string;
  barClassName?: string;
}

export function ProgressBar({
  value,
  label,
  className = "h-2.5 bg-navy-100",
  barClassName = "from-teal-500 to-sky-500",
}: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`w-full overflow-hidden rounded-full ${className}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className={`h-full rounded-full bg-gradient-to-r transition-all duration-700 ease-out ${barClassName}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
