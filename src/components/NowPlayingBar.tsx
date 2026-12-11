import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { useAudioPlayer } from '../context/AudioContext';

function formatTime(seconds: number): string {
  const s = Math.floor(seconds);
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function NowPlayingBar() {
  const { activeTrack, isPlaying, elapsed, duration, muted, toggleTrack, stopTrack, toggleMute } =
    useAudioPlayer();

  if (!activeTrack) return null;

  const progressPct = duration > 0 ? Math.min(100, (elapsed / duration) * 100) : 0;

  return (
    <aside
      aria-label="Audio Preview Player"
      className="sticky bottom-0 z-30 border-t border-[var(--line)] bg-[var(--card)]/95 backdrop-blur-sm shadow-sm"
    >
      <div className="max-w-[1200px] mx-auto px-page-margin py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => toggleTrack(activeTrack)}
            aria-label={isPlaying ? `Pause ${activeTrack.title}` : `Play ${activeTrack.title}`}
            className="btn-type inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-full bg-[var(--red)] text-white hover:bg-[var(--red-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-4 h-4 fill-current ml-0.5" aria-hidden="true" />
            )}
          </button>

          <div className="min-w-0">
            <p className="font-bold text-[var(--brown)] truncate">
              {activeTrack.title}
            </p>
            <p className="text-[0.85rem] text-[var(--brown-soft)] truncate">
              {isPlaying ? 'Playing acoustic preview' : 'Paused'} · Ronnie W. Scott
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-3 flex-1 max-w-md">
          <span className="text-[0.8rem] text-[var(--brown-soft)] tabular-nums w-9 text-right">
            {formatTime(elapsed)}
          </span>
          <div className="flex-1 h-1.5 bg-[var(--beige)] rounded-full overflow-hidden">
            <div
              className="h-full bg-[var(--red)] transition-[width] duration-100"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="text-[0.8rem] text-[var(--brown-soft)] tabular-nums w-9">
            {formatTime(duration)}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute audio preview' : 'Mute audio preview'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--brown-soft)] hover:text-[var(--red)] hover:bg-[var(--cream-2)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
          >
            {muted ? (
              <VolumeX className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Volume2 className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={stopTrack}
            aria-label="Close preview player"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-[var(--brown-soft)] hover:text-[var(--red)] hover:bg-[var(--cream-2)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--red)]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
