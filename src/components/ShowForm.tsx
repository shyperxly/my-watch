export function ShowForm() {
  return (
    <form className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6">
      {/*form header */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          ← Back
        </button>
        <h2 className="text-lg font-semibold text-zinc-100">
          Add New Show / Movie
        </h2>
      </div>
      <div className="w-12"></div>
      {/*konten*/}
      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:w-40 sm:shrink-0">
            <label className="cursor-pointer text-xs font-medium text-zinc-200 flex h-52 w-36 items-center justify-center rounded-lg border border-dashed border-zinc-700 bg-zinc-800/60">
              Upload Poster
              <input type="file" accept="image/*" className="hidden" />
            </label>
        </div>
        <div className="flex-1 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Demon Slayer"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
            />
          </div>

        </div>
      </div>
    </form>
  );
}
