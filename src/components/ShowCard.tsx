import { ProgressBar } from "./ProgressBar";

interface ShowCardProps {
  title: string;
  type: "Movie" | "TV Series";
  year?: number;
  genre?: string;
  status: string;
  percentage?: number;
  seasonsText?: string;
}

export function ShowCard({
  title,
  type,
  year,
  genre,
  status,
  percentage = 0,
  seasonsText,
}: ShowCardProps) {
  return (
    <div className="flex w-full items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 transition hover:border-purple-500/60 hover:bg-zinc-900">
      
      {/* Placeholder Img */}
      <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-xs text-zinc-500">
        No Img
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-base font-semibold text-zinc-100">
              {title}
            </h3>
            {type === "TV Series" ? (
              <span className="shrink-0 text-sm font-semibold text-purple-400">
                {percentage}%
              </span>
            ) : (
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  status === "Completed"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-zinc-800 text-zinc-300"
                }`}
              >
                {status === "Completed" ? "✓ Completed" : status}
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-zinc-400">
            {type}
            {year ? ` • ${year}` : ""}
            {genre ? ` • ${genre}` : ""}
          </p>
        </div>
        {/* Progress TV Series */}
        {type === "TV Series" && (
          <div className="space-y-1.5">
            {seasonsText && (
              <p className="text-xs text-zinc-500">{seasonsText}</p>
            )}
            <ProgressBar percentage={percentage} />
          </div>
        )}
      </div>
    </div>
  );
}
