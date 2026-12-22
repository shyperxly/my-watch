interface ProgressBarProps {
  percentage: number;
}

export function ProgressBar({ percentage }: ProgressBarProps) {
  const safePercentage = Math.min(100, Math.max(0, percentage));

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
      <div
        className="h-full rounded-full bg-purple-500 transition-all duration-300"
        style={{ width: `${safePercentage}%` }}
      />
    </div>
  );
}
