export function SearchFilter() {
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        type="text"
        placeholder="Search watchlist..."
        className="flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
      />

      <div className="flex gap-2">
        <select className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-purple-500">
          <option value="All">All Types</option>
          <option value="Movie">Movie</option>
          <option value="TV Series">TV Series</option>
        </select>

        <select className="rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-purple-500">
          <option value="All">All Status</option>
          <option value="Plan to Watch">Plan to Watch</option>
          <option value="Watching">Watching</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
    </div>
  );
}
