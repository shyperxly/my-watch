import type { Episode } from "../types/watchlist";

export function calculateProgress(episodes: Episode[]): {
  watched: number;
  total: number;
  percentage: number;
} {
  const total = episodes.length;
  const watched = episodes.filter((ep) => ep.watched).length;
  const percentage = total === 0 ? 0 : Math.round((watched / total) * 100);

  return { watched, total, percentage };
}
