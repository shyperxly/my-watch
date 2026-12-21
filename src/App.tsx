import { useEffect, useState } from "react";
import type {
  AppView,
  Episode,
  MediaType,
  Series,
  WatchStatus,
} from "./types/watchlist";
import {
  loadEpisodes,
  loadSeries,
  saveEpisodes,
  saveSeries,
} from "./utils/storage";
import { Watchlist } from "./components/Watchlist";

export default function App() {
  const [seriesList, setSeriesList] = useState<Series[]>(() => loadSeries());
  const [episodeList, setEpisodeList] = useState<Episode[]>(() => loadEpisodes());

  const [currentView, setCurrentView] = useState<AppView>("watchlist");
  const [selectedSeriesId, setSelectedSeriesId] = useState<string | null>(null);
  const [editingSeries, setEditingSeries] = useState<Series | null>(null);
  const [editingEpisode, setEditingEpisode] = useState<Episode | null>(null);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<MediaType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<WatchStatus | "All">("All");

  // Sync state ke localStorage setiap ada perubahan
  useEffect(() => {
    saveSeries(seriesList);
  }, [seriesList]);

  useEffect(() => {
    saveEpisodes(episodeList);
  }, [episodeList]);

  const handleSelectShow = (id: string) => {
    setSelectedSeriesId(id);
    setCurrentView("detail");
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto max-w-3xl px-4 py-8">
        {currentView === "watchlist" && (
          <Watchlist
            seriesList={seriesList}
            episodeList={episodeList}
            search={search}
            onSearchChange={setSearch}
            typeFilter={typeFilter}
            onTypeFilterChange={setTypeFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onAddNew={() => {
              setEditingSeries(null);
              setCurrentView("add-show");
            }}
            onSelectShow={handleSelectShow}
          />
        )}

        {currentView !== "watchlist" && (
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-center">
            <p className="text-zinc-300">
              View aktif: <span className="font-mono text-purple-400">{currentView}</span>
            </p>
            <button
              type="button"
              onClick={() => setCurrentView("watchlist")}
              className="mt-4 rounded-lg bg-zinc-800 px-4 py-2 text-sm hover:bg-zinc-700"
            >
              ← Back to Watchlist
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
