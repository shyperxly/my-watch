import { useState } from "react";
import type { Episode, Series } from "../types/watchlist";
import { calculateProgress } from "../utils/progress";
import { ProgressBar } from "./ProgressBar";
import { EpisodeList } from "./EpisodeList";

interface ShowDetailProps {
  show: Series;
  episodes: Episode[];
  onBack: () => void;
  onEditShow: () => void;
  onDeleteShow: () => void;
  onAddEpisode: () => void;
  onToggleWatched: (episodeId: string) => void;
  onEditEpisode: (episode: Episode) => void;
  onDeleteEpisode: (episodeId: string) => void;
}

export function ShowDetail({
  show,
  episodes,
  onBack,
  onEditShow,
  onDeleteShow,
  onAddEpisode,
  onToggleWatched,
  onEditEpisode,
  onDeleteEpisode,
}: ShowDetailProps) {
  const seasons = Array.from(new Set(episodes.map((ep) => ep.season))).sort(
    (a, b) => a - b
  );
  const [selectedSeason, setSelectedSeason] = useState<number | "All">("All");

  const { watched, total, percentage } = calculateProgress(episodes);

  const visibleEpisodes = episodes
    .filter((ep) => selectedSeason === "All" || ep.season === selectedSeason)
    .sort((a, b) =>
      a.season !== b.season
        ? a.season - b.season
        : a.episodeNumber - b.episodeNumber
    );

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          ← Back to Watchlist
        </button>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onEditShow}
            className="rounded-lg border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={onDeleteShow}
            className="rounded-lg border border-red-500/40 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/10"
          >
            Delete
          </button>
        </div>
      </div>

      {/* Info Card */}
      <div className="flex flex-col gap-5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-5 sm:flex-row">
        <div className="h-52 w-36 shrink-0 overflow-hidden rounded-lg bg-zinc-800">
          {show.poster ? (
            <img
              src={show.poster}
              alt={show.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs text-zinc-500">
              No Poster
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">{show.title}</h1>
            <p className="mt-1 text-sm text-zinc-400">
              {show.type}
              {show.year ? ` • ${show.year}` : ""}
              {show.genre ? ` • ${show.genre}` : ""}
            </p>
            <span className="mt-3 inline-block rounded-full bg-zinc-800 px-3 py-0.5 text-xs font-medium text-zinc-200">
              {show.status}
            </span>

            {show.description && (
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {show.description}
              </p>
            )}
          </div>

          {show.type === "TV Series" && (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-400">
                  Progress ({watched}/{total} episodes watched)
                </span>
                <span className="font-semibold text-purple-400">
                  {percentage}%
                </span>
              </div>
              <ProgressBar percentage={percentage} />
            </div>
          )}
        </div>
      </div>

      {/* Episodes Section */}
      {show.type === "TV Series" && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <h2 className="text-lg font-semibold text-zinc-100">Episodes</h2>
              {seasons.length > 0 && (
                <select
                  value={selectedSeason}
                  onChange={(e) =>
                    setSelectedSeason(
                      e.target.value === "All" ? "All" : Number(e.target.value)
                    )
                  }
                  className="rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-xs text-zinc-200 outline-none focus:border-purple-500"
                >
                  <option value="All">All Seasons</option>
                  {seasons.map((s) => (
                    <option key={s} value={s}>
                      Season {s}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <button
              type="button"
              onClick={onAddEpisode}
              className="rounded-lg bg-purple-600 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-purple-500"
            >
              + Add Episode
            </button>
          </div>

          <EpisodeList
            episodes={visibleEpisodes}
            onToggleWatched={onToggleWatched}
            onEdit={onEditEpisode}
            onDelete={onDeleteEpisode}
          />
        </section>
      )}
    </div>
  );
}
