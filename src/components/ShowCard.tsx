import type { Episode, Series } from "../types/watchlist";
import { calculateProgress } from "../utils/progress";
import { ProgressBar } from "./ProgressBar";

interface ShowCardProps {
  show: Series;
  episodes: Episode[];
  onSelect: (id: string) => void;
}

export function ShowCard({ show, episodes, onSelect }: ShowCardProps) {
  const { total, percentage } = calculateProgress(episodes);
  const seasonCount = new Set(episodes.map((ep) => ep.season)).size;

  return (
    <button
      type="button"
      onClick={() => onSelect(show.id)}
      className="flex w-full items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 text-left transition hover:border-purple-500/60 hover:bg-zinc-900"
    >
      {/* Poster */}
      <div className="h-24 w-16 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
        {show.poster ? (
          <img
            src={show.poster}
            alt={show.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
            No Img
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-base font-semibold text-zinc-100">
              {show.title}
            </h3>
            {show.type === "TV Series" ? (
              <span className="shrink-0 text-sm font-semibold text-purple-400">
                {percentage}%
              </span>
            ) : (
              <span
                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  show.status === "Completed"
                    ? "bg-emerald-500/15 text-emerald-400"
                    : "bg-zinc-800 text-zinc-300"
                }`}
              >
                {show.status === "Completed" ? "✓ Completed" : show.status}
              </span>
            )}
          </div>

          <p className="mt-0.5 text-xs text-zinc-400">
            {show.type}
            {show.year ? ` • ${show.year}` : ""}
            {show.genre ? ` • ${show.genre}` : ""}
          </p>
        </div>

        {/* Bottom: Progress bar untuk TV Series */}
        {show.type === "TV Series" && (
          <div className="space-y-1.5">
            <p className="text-xs text-zinc-500">
              {seasonCount} Season{seasonCount !== 1 ? "s" : ""} • {total} Episode
              {total !== 1 ? "s" : ""}
            </p>
            <ProgressBar percentage={percentage} />
          </div>
        )}
      </div>
    </button>
  );
}
