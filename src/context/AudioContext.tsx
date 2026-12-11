import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import type { Track } from '../data/artistData';
import { previewEngine } from '../audio/previewPlayer';

interface AudioContextValue {
  activeTrackId: string | null;
  activeTrack: Track | null;
  isPlaying: boolean;
  elapsed: number;
  duration: number;
  muted: boolean;
  toggleTrack: (track: Track) => void;
  stopTrack: () => void;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [activeTrack, setActiveTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(24);
  const [muted, setMuted] = useState(false);

  const stopTrack = useCallback(() => {
    previewEngine.stop();
    setIsPlaying(false);
    setActiveTrack(null);
    setElapsed(0);
  }, []);

  const toggleTrack = useCallback(
    (track: Track) => {
      if (activeTrack?.id === track.id && isPlaying) {
        previewEngine.stop();
        setIsPlaying(false);
        return;
      }

      setActiveTrack(track);
      setIsPlaying(true);
      setElapsed(0);
      setDuration(track.durationSeconds);

      previewEngine.start(
        track,
        (currentElapsed, totalDuration) => {
          setElapsed(currentElapsed);
          setDuration(totalDuration);
        },
        () => {
          setIsPlaying(false);
          setElapsed(0);
        },
      );
    },
    [activeTrack, isPlaying],
  );

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      previewEngine.setMuted(next);
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      previewEngine.stop();
    };
  }, []);

  return (
    <AudioContext.Provider
      value={{
        activeTrackId: isPlaying && activeTrack ? activeTrack.id : null,
        activeTrack,
        isPlaying,
        elapsed,
        duration,
        muted,
        toggleTrack,
        stopTrack,
        toggleMute,
      }}
    >
      {children}
    </AudioContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioProvider');
  }
  return ctx;
}
