"use client";

import { useEffect, useRef } from "react";

type HlsVideoProps = {
  src: string;
  className?: string;
};

export function HlsVideo({ src, className }: HlsVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    let disposed = false;
    let restarting = false;
    let player: { destroy: () => void } | null = null;

    const play = () => {
      video.play().catch(() => {});
    };

    const restart = () => {
      if (restarting || disposed) return;
      restarting = true;
      video.currentTime = 0;
      play();
      window.setTimeout(() => {
        restarting = false;
      }, 500);
    };

    const onEnded = () => restart();
    const onPause = () => {
      if (!Number.isFinite(video.duration)) return;
      if (video.currentTime < video.duration - 0.6) return;
      restart();
    };

    video.addEventListener("ended", onEnded);
    video.addEventListener("pause", onPause);

    const setup = async () => {
      if (video.canPlayType("application/vnd.apple.mpegurl")) {
        video.loop = true;
        video.src = src;
        play();
        return;
      }

      video.loop = false;
      const { default: Hls } = await import("hls.js");
      if (disposed || !Hls.isSupported()) return;

      const instance = new Hls();
      if (disposed) {
        instance.destroy();
        return;
      }
      player = instance;
      instance.loadSource(src);
      instance.attachMedia(video);
      instance.on(Hls.Events.MANIFEST_PARSED, play);
      instance.on(Hls.Events.MEDIA_ENDED, restart);
    };

    void setup();

    return () => {
      disposed = true;
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("pause", onPause);
      player?.destroy();
    };
  }, [src]);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      playsInline
      className={className}
    />
  );
}
