import type { Series, Episode } from "../types/watchlist";
const SERIES_KEY = "mywatch_series";
const EPISODES_KEY = "mywatch_episodes";

export function loadSeries(): Series[] {
  try {
    const raw = localStorage.getItem(SERIES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];    
  }
}

export function loadEpisodes(): Episode[] {
  try {
    const raw = localStorage.getItem(EPISODES_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];    
  }
}

export function saveSeries(series: Series[]): void {
  localStorage.setItem(SERIES_KEY, JSON.stringify(series));
}

export function saveEpisodes(episodes: Episode[]): void {
  localStorage.setItem(EPISODES_KEY, JSON.stringify(episodes));
}