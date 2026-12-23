import type { Episode } from "../types/watchlist";

interface EpisodeListProps {
  episodes: Episode[];
  onToggleWatched: (episodeId: string) => void;
  onEdit: (episode: Episode) => void;
  onDelete: (episodeId: string) => void;
}

export function EpisodeList({
  episodes,
  onToggleWatched,
  onEdit,
  onDelete,
}: EpisodeListProps) {
  if (episodes.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-4 py-8 text-center text-sm text-zinc-500">
        Belum ada episode untuk season ini.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {episodes.map((ep) => (
        <div
          key={ep.id}
          className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex min-w-0 items-start gap-3">
            <button
              type="button"
              onClick={() => onToggleWatched(ep.id)}
              title={ep.watched ? "Mark as Not Watched" : "Mark as Watched"}
              className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs transition ${
                ep.watched
                  ? "border-purple-500 bg-purple-600 text-white"
                  : "border-zinc-600 text-transparent hover:border-purple-400"
              }`}
            >
              ✓
            </button>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-zinc-500">
                  S{ep.season} · Ep {ep.episodeNumber}
                </span>
                <p
                  className={`truncate text-sm font-medium ${
                    ep.watched ? "text-zinc-400 line-through" : "text-zinc-100"
                  }`}
                >
                  {ep.title}
                </p>
                {ep.platform && (
                  <span className="rounded bg-zinc-800 px-2 py-0.5 text-[11px] text-zinc-300">
                    {ep.platform}
                  </span>
                )}
              </div>

              {(ep.notes || ep.link) && (
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">
                  {ep.notes && <span className="truncate">{ep.notes}</span>}
                  {ep.link && (
                    <a
                      href={ep.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-purple-400 hover:underline"
                    >
                      Watch Link ↗
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 self-end sm:self-center">
            <button
              type="button"
              onClick={() => onEdit(ep)}
              className="rounded-md border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300 transition hover:bg-zinc-800"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(ep.id)}
              className="rounded-md border border-red-500/30 px-2.5 py-1 text-xs text-red-400 transition hover:bg-red-500/10"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
