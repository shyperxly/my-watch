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
import { Watchlist } from "./components/WatchList";
import { ShowForm } from "./components/ShowForm";
import { ShowDetail } from "./components/ShowDetail";
import { EpisodeForm } from "./components/EpisodeForm";

export default function App() {
  const [seriesList, setSeriesList] = useState<Series[]>(() => loadSeries());
  const [episodeList, setEpisodesList] = useState<Episode[]>(() => loadEpisodes());

  const [currentView, setCurrentView] = useState<AppView>("watchlist");
  const [selectedSeriesId, setSeletctedSeriesId] = useState<string | null>(null);
  const [editingSeries, setEditingSeries] = useState<Series | null>(null);
  const [editingEpisode, setEditingEpisode] = useState<Episode | null>(null);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<MediaType | "All">("All");
  const [statusFilter, setStatusFilter] = useState<WatchStatus | "All">("All");

  useEffect(() => {
    saveSeries(seriesList);
  }, [seriesList]);

  useEffect(() => {
    saveEpisodes(episodeList);
  }, [episodeList]);

  const selectedSeries = seriesList.find((s) => s.id === selectedSeriesId);
  const selectedEpisodes = episodeList.filter(
    (ep) => ep.seriesId === selectedSeriesId
  );

  // CRUD SERIES
  const handleSaveShow = (show: Series) => {
    if (editingSeries) {
      setSeriesList((prev) => prev.map((s) => (s.id === show.id ? show : s)));
      setEditingSeries(null);
      setCurrentView("detail");
    } else {
      setSeriesList((prev) => [...prev, show]);
      setCurrentView("watchlist");
    }
  };

  const handledDeleteShow = () => {
    if (!selectedSeries) return;
    const confirmed = window.confirm(
      `Delete "${selectedSeries.title}" and all its episodes?`
    );
    if (!confirmed) return;

    setSeriesList((prev) => prev.filter((s) => s.id !== selectedSeries.id));
    setEpisodesList((prev) =>
      prev.filter((ep) => ep.seriesId !== selectedSeries.id)
    );
    setSeletctedSeriesId(null);
    setCurrentView("watchlist");
  };

  // EPISODE CRUD
  const handleSaveEpisode = (episode: Episode) => {
    setEpisodesList((prev) =>
      editingEpisode
        ? prev.map((ep) => (ep.id === episode.id ? episode : ep))
        : [...prev, episode]
    );
    setEditingEpisode(null);
    setCurrentView("detail");
  };

  const handleToggleWatched = (episodeId: string) => {
    setEpisodesList((prev) =>
      prev.map((ep) =>
        ep.id === episodeId ? { ...ep, watched: !ep.watched } : ep
      )
    );
  };

  const handleDeleteEpisode = (episodeId: string) => {
    const confirmed = window.confirm("Delete this episode?");
    if (!confirmed) return;
    setEpisodesList((prev) => prev.filter((ep) => ep.id !== episodeId));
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
            onSelectShow={(id) => {
              setSeletctedSeriesId(id);
              setCurrentView("detail");
            }}
          />
        )}

        {(currentView === "add-show" || currentView === "edit-show") && (
          <ShowForm
            initialData={currentView === "edit-show" ? editingSeries : null}
            onSave={handleSaveShow}
            onCancel={() => {
              if (currentView === "edit-show" && selectedSeries) {
                setEditingSeries(null);
                setCurrentView("detail");
              } else {
                setCurrentView("watchlist");
              }
            }}
          />
        )}

        {currentView === "detail" && selectedSeries && (
          <ShowDetail
            show={selectedSeries}
            episodes={selectedEpisodes}
            onBack={() => {
              setSeletctedSeriesId(null);
              setCurrentView("watchlist");
            }}
            onEditShow={() => {
              setEditingSeries(selectedSeries);
              setCurrentView("edit-show");
            }}
            onDeleteShow={handledDeleteShow}
            onAddEpisode={() => {
              setEditingEpisode(null);
              setCurrentView("add-episode");
            }}
            onToggleWatched={handleToggleWatched}
            onEditEpisode={(ep) => {
              setEditingEpisode(ep);
              setCurrentView("edit-episode")
            }}
            onDeleteEpisode={handleDeleteEpisode}
          />
        )}

        {(currentView === "add-episode" || currentView === "edit-episode") &&
          selectedSeriesId && (
            <EpisodeForm
              seriesId={selectedSeriesId}
              initialData={
                currentView === "edit-episode" ?
                  editingEpisode : null
              }
              onSave={handleSaveEpisode}
              onCancel={() => {
                setEditingEpisode(null);
                setCurrentView("detail");
              }}
            />
          )}
      </main>
    </div>
  );
}