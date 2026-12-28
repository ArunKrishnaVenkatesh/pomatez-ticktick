import tick from "assets/audios/tick.mp3";
import { useEffect, useRef } from "react";

/**
 * Loops the ticking sound while enabled, at the given volume (%) and speed.
 */
export const useTickingSound = (
  enabled: boolean,
  volume: number,
  speed: number
) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!enabled) {
      audioRef.current?.pause();
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio(tick);
      audio.loop = true;
      audioRef.current = audio;
    }

    const audio = audioRef.current;
    audio.volume = Math.min(1, Math.max(0, volume / 100));
    audio.playbackRate = Math.min(2, Math.max(0.5, speed));

    if (audio.paused && audio.readyState > 0) {
      audio.currentTime = 0;
    }

    audio.play().catch((e) => {
      console.warn("There was a problem playing sound", e);
    });
  }, [enabled, volume, speed]);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);
};
