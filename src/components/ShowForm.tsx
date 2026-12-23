import { useState } from "react";
import type { MediaType, Series, WatchStatus } from "../types/watchlist";

interface ShowFormProps {
  initialData?: Series | null;
  onSave: (show: Series) => void;
  onCancel: () => void;
}

export function ShowForm({ initialData, onSave, onCancel }: ShowFormProps) {
  const isEditing = Boolean(initialData);

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [type, setType] = useState<MediaType>(initialData?.type ?? "TV Series");
  const [year, setYear] = useState(initialData?.year?.toString() ?? "");
  const [genre, setGenre] = useState(initialData?.genre ?? "");
  const [status, setStatus] = useState<WatchStatus>(
    initialData?.status ?? "Plan to Watch"
  );
  const [description, setDescription] = useState(
    initialData?.description ?? ""
  );
  const [poster, setPoster] = useState<string | undefined>(initialData?.poster);
  const [error, setError] = useState("");

  const handlePosterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("File poster harus berupa gambar (JPG, PNG, WebP, dll).");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Ukuran gambar maksimal 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPoster(reader.result);
        setError("");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedTitle = title.trim();
    if (!trimmedTitle) {
      setError("Title wajib diisi.");
      return;
    }

    const parsedYear = year.trim() ? Number(year) : undefined;
    if (
      parsedYear !== undefined &&
      (Number.isNaN(parsedYear) || parsedYear < 1900)
    ) {
      setError("Tahun tidak valid.");
      return;
    }

    onSave({
      id: initialData?.id ?? crypto.randomUUID(),
      title: trimmedTitle,
      type,
      status,
      year: parsedYear,
      genre: genre.trim() || undefined,
      description: description.trim() || undefined,
      poster,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6"
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onCancel}
          className="text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          ← Back
        </button>
        <h2 className="text-lg font-semibold text-zinc-100">
          {isEditing ? "Edit Show / Movie" : "Add New Show / Movie"}
        </h2>
        <div className="w-12" />
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="flex flex-col gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:w-44 sm:shrink-0">
          {poster ? (
            <>
              <div className="h-56 w-40 overflow-hidden rounded-lg border border-zinc-700 bg-zinc-800">
                <img
                  src={poster}
                  alt="Preview poster"
                  className="h-full w-full object-cover"
                />
              </div>

              <label className="w-full cursor-pointer rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-1.5 text-center text-xs font-medium text-zinc-200 transition hover:bg-zinc-700">
                Change Poster
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePosterChange}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => setPoster(undefined)}
                className="text-xs text-red-400 transition hover:text-red-300"
              >
                Remove Poster
              </button>
            </>
          ) : (
            <label className="flex h-56 w-40 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-zinc-700 bg-zinc-950/60 p-3 text-center transition hover:border-purple-500/60">
              <span className="text-xl text-zinc-500">🖼️</span>
              <span className="text-xs font-medium text-zinc-300">
                Upload Poster
              </span>
              <span className="text-[10px] text-zinc-500">
                JPG, PNG (Max 2MB)
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePosterChange}
                className="hidden"
              />
            </label>
          )}
        </div>

        <div className="flex-1 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">
              Title <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Attack on Titan"
              className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Type <span className="text-red-400">*</span>
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as MediaType)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-purple-500"
              >
                <option value="TV Series">TV Series</option>
                <option value="Movie">Movie</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as WatchStatus)}
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-purple-500"
              >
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
                value={year}
                onChange={(e) => setYear(e.target.value)}
                placeholder="e.g. 2019"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-zinc-400">
                Genre
              </label>
              <input
                type="text"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                placeholder="e.g. Action, Sci-Fi"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-medium text-zinc-400">
              Description (Optional)
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description about this show or movie..."
              className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none focus:border-purple-500"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-zinc-800 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-800"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="rounded-lg bg-purple-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
        >
          {isEditing ? "Save Changes" : "Save"}
        </button>
      </div>
    </form>
  );
}
