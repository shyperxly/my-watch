import { useState } from "react";
import type { Episode } from "../types/watchlist";

interface EpisodeFormProps {
  seriesId: string;
  initialData?: Episode | null;
  onSave: (episode: Episode) => void;
  onCancel: () => void;
}

export function EpisodeForm({
  seriesId,
  initialData,
  onSave,
  onCancel,
}: EpisodeFormProps) {
  const isEditing = Boolean(initialData);

  const [season, setSeason] = useState(initialData?.season.toString() ?? "1");
  const [episodeNumber, setEpisodeNumber] = useState(
    initialData?.episodeNumber.toString() ?? ""
  );
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [platform, setPlatform] = useState(initialData?.platform ?? "");
  const [link, setLink] = useState(initialData?.link ?? "");
  const [notes, setNotes] = useState(initialData?.notes ?? "");
  const [watched, setWatched] = useState(initialData?.watched ?? false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const parsedSeason = Number(season);
    const parsedEpNum = Number(episodeNumber);
    const trimmedTitle = title.trim();

    if (Number.isNaN(parsedSeason) || parsedSeason <= 0) {
      setError("Season harus lebih dari 0.");
      return;
    }

    if (Number.isNaN(parsedEpNum) || parsedEpNum <= 0) {
      setError("Episode Number harus lebih dari 0.");
      return;
    }

    if (!trimmedTitle) {
      setError("Episode Title wajib diisi.");
      return;
    }

    onSave({
      id: initialData?.id ?? crypto.randomUUID(),
      seriesId,
      season: parsedSeason,
      episodeNumber: parsedEpNum,
      title: trimmedTitle,
      platform: platform.trim() || undefined,
      link: link.trim() || undefined,
      notes: notes.trim() || undefined,
      watched,
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl border border-zinc-800 bg-zinc-900/70 p-6"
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
          {isEditing ? "Edit Episode" : "Add Episode"}
        </h2>
        <div className="w-12" />
      </div>

      {error && (
        <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-2 text-sm text-red-400">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">
            Season <span className="text-red-400">*</span>
          </label>
          <input
            type="number"
            min={1}
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none transition focus:border-purple-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">
            Episode Number <span className="text-red-400">*</span>
          </label>
          <input
            type="number"
            min={1}
            value={episodeNumber}
            onChange={(e) => setEpisodeNumber(e.target.value)}
            placeholder="e.g. 1"
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-zinc-400">
          Episode Title <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. The Flame Hashira Kyojuro Rengoku"
          className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">
            Platform
          </label>
          <input
            type="text"
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
            placeholder="YouTube / Netflix / Others"
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-zinc-400">
            Link
          </label>
          <input
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-xs font-medium text-zinc-400">
          Notes (Optional)
        </label>
        <textarea
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any notes for this episode..."
          className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 placeholder-zinc-500 outline-none transition focus:border-purple-500"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium text-zinc-400">
          Status
        </label>
        <div className="flex gap-6 text-sm text-zinc-200">
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="episode-status"
              checked={!watched}
              onChange={() => setWatched(false)}
              className="accent-purple-500"
            />
            Not Watched
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="episode-status"
              checked={watched}
              onChange={() => setWatched(true)}
              className="accent-purple-500"
            />
            Watched
          </label>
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
          {isEditing ? "Save Changes" : "Save Episode"}
        </button>
      </div>
    </form>
  );
}
