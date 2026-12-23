import type { Episode, MediaType, Series, WatchStatus } from "../types/watchlist";
import { SearchFilter } from "./SearchFilter";
import { ShowCard } from "./ShowCard";

interface WatchlistProps {
  seriesList: Series[];
  episodeList: Episode[];
  search: string;
  onSearchChange: (value: string) => void;
  typeFilter: MediaType | "All";
  onTypeFilterChange: (value: MediaType | "All") => void;
  statusFilter: WatchStatus | "All";
  onStatusFilterChange: (value: WatchStatus | "All") => void;
  onAddNew: () => void;
  onSelectShow: (id: string) => void;
}

export function Watchlist({
  seriesList,
  episodeList,
  search,
  onSearchChange,
  typeFilter,
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  onAddNew,
  onSelectShow,
}: WatchlistProps) {
  const filteredSeries = seriesList.filter((show) => {
    const matchSearch = show.title.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || show.type === typeFilter;
    const matchStatus = statusFilter === "All" || show.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            My<span className="text-purple-500">Watch</span>
          </h1>
          <p className="text-sm text-zinc-400">
            Personal movie & TV series watchlist
          </p>
        </div>

        <button
          type="button"
          onClick={onAddNew}
          className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
        >
          + Add New
        </button>
      </header>

      <SearchFilter
        search={search}
        onSearchChange={onSearchChange}
        typeFilter={typeFilter}
        onTypeFilterChange={onTypeFilterChange}
        statusFilter={statusFilter}
        onStatusFilterChange={onStatusFilterChange}
      />

      {seriesList.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-14 text-center">
          <p className="text-zinc-400">
            Your watchlist is empty. Add your first show.
          </p>
          <button
            type="button"
            onClick={onAddNew}
            className="mt-4 rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
          >
            + Add Show / Movie
          </button>
        </div>
      ) : filteredSeries.length === 0 ? (
        <div className="rounded-xl border border-dashed border-zinc-800 bg-zinc-900/40 px-6 py-12 text-center">
          <p className="text-zinc-400">No shows match your search or filter.</p>
        </div>
      ) : (
        <div className="grid gap-3">
          {filteredSeries.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              episodes={episodeList.filter((ep) => ep.seriesId === show.id)}
              onSelect={onSelectShow}
            />
          ))}
        </div>
      )}
    </div>
  );
}
