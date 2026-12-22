import { SearchFilter } from "./components/SearchFilter";

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <main className="mx-auto max-w-3xl px-4 py-8">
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
            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
          >
            + Add New
          </button>
        </header>
        <SearchFilter />
      </main>
    </div>
  );
}
