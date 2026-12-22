export function ShowForm() {
  return (
    <form className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6">
      {/* Header */}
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
        <div className="w-12" />
      </div>

      {/* Konten */}
      <div className="flex flex-col gap-6 sm:flex-row">
        {/* Poster */}
        <div className="flex flex-col items-center gap-3 sm:w-40 sm:shrink-0">
          <label className="flex h-52 w-36 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-zinc-700 bg-zinc-800/60 p-3 text-center transition hover:border-purple-500/60">
            <span className="text-xs font-medium text-zinc-200">
              Upload Poster
            </span>
            <span className="text-[10px] text-zinc-500">
              JPG, PNG (Max 2MB)
            </span>
            <input type="file" accept="image/*" className="hidden" />
          </label>
        </div>

        {/* Input */}
        <div className="flex-1 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. Demon Slayer"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Type <span className="text-red-400">*</span>
              </label>
              <select className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-purple-500">
                <option value="TV Series">TV Series</option>
                <option value="Movie">Movie</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Status
              </label>
              <select className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-purple-500">
                <option value="Plan to Watch">Plan to Watch</option>
                <option value="Watching">Watching</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Year
              </label>
              <input
                type="number"
                placeholder="e.g. 2019"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Genre
              </label>
              <input
                type="text"
                placeholder="e.g. Action, Sci-Fi"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">
              Description (optional)
            </label>
            <textarea
              rows={3}
              placeholder="Short description about this show or movie..."
              className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
            />
          </div>
        </div>
      </div>

      {/* Tombol */}
      <div className="flex justify-end gap-3 border-t border-zinc-800 pt-4">
        <button
          type="button"
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
        >
          Save
        </button>
      </div>
    </form>
  );
}
