import {ProgressBar} from "./components/ProgressBar";

interface ShowCardProps {
  title: string;
  type: "Movie" | "TV Series";
  year?: number;
  genre?: string;
  status: string;
  percentage?: number;
  seasonsText?: string;
}

export function ShowCard ({
  title,
  type,
  year,
  genre,
  status,
  percentage = 0,
  seasonsText,
}: ShowCardProps) {
  return (
    <div className="flex w-full items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/70 p-3 transition hover:border-purple-500/60 hover:bg-zinc-900"> 
      <div className="flex h-24 w-16 shrink-0 items-center justify-center rounded-lg bg-zinc-800 text-xs text-zinc-500">
        No Img
      </div>
      <div> 
        <div>
          <h3>{type === "TV Series" ? </h3>
        </div>
      </div>
    </div>
  )
}

