"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play } from "lucide-react";

const time = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

// For audio the duo hosts themselves. The bars are the real sound and are flat when nothing plays.
export function PreviewPlayer({ title, src, onPlaying, onTime }: { title: string; src: string; onPlaying?: (playing: boolean) => void; onTime?: (seconds: number) => void }) {
  const t = useTranslations("player");
  const audio = useRef<HTMLAudioElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const graph = useRef<{ context: AudioContext; analyser: AnalyserNode } | null>(null);
  const [playing, setPlaying] = useState(false); // sound is really playing
  const [active, setActive] = useState(false); // play was pressed (may still be loading)
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState(0);
  const [length, setLength] = useState(0);
  useEffect(() => { onPlaying?.(playing); }, [playing, onPlaying]);
  useEffect(() => () => onPlaying?.(false), [onPlaying]);

  useEffect(() => {
    const c = canvas.current!, ctx = c.getContext("2d")!;
    let frame = 0;
    const data = new Uint8Array(64);
    const draw = () => {
      if (playing) graph.current?.analyser.getByteFrequencyData(data); else data.fill(0);
      ctx.clearRect(0, 0, c.width, c.height);
      data.forEach((v, i) => {
        const h = Math.max(2, (v / 255) * c.height);
        ctx.fillStyle = i % 8 === 7 ? "#ff4a5c" : "#a98bff";
        ctx.fillRect(i * (c.width / 64), (c.height - h) / 2, c.width / 128, h);
      });
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => () => { graph.current?.context.close(); }, []);

  async function toggle() {
    const el = audio.current!;
    if (!el.paused) return el.pause();
    setFailed(false);
    try {
    if (!graph.current) {
      const context = new AudioContext(), analyser = context.createAnalyser();
      analyser.fftSize = 128;
      context.createMediaElementSource(el).connect(analyser).connect(context.destination);
      graph.current = { context, analyser };
    }
    await graph.current.context.resume();
    await el.play();
    } catch (error) {
      // Pausing before playback starts is not a failure.
      if ((error as Error).name !== "AbortError") { setFailed(true); setActive(false); setPlaying(false); }
    }
  }

  return (
    <div>
      <canvas ref={canvas} width={640} height={96} aria-hidden className="h-24 w-full" />
      <audio ref={audio} src={src} preload="metadata" onPlay={() => setActive(true)} onPlaying={() => setPlaying(true)} onWaiting={() => setPlaying(false)} onPause={() => { setActive(false); setPlaying(false); }} onEnded={() => { setActive(false); setPlaying(false); }} onError={() => { setFailed(true); setActive(false); setPlaying(false); }} onTimeUpdate={(e) => { setAt(e.currentTarget.currentTime); onTime?.(e.currentTarget.currentTime); }} onLoadedMetadata={(e) => setLength(e.currentTarget.duration)} />
      <div className="mt-4 flex items-center gap-4">
        <button type="button" onClick={toggle} aria-label={t(active ? "pause" : "play", { title })} className="grid size-14 shrink-0 place-items-center rounded-full bg-paper text-ink hover:bg-violet">
          {active ? <Pause aria-hidden fill="currentColor" /> : <Play aria-hidden fill="currentColor" />}
        </button>
        <input type="range" min={0} max={length || 0} step={0.1} value={at} aria-label={t("progress")} aria-valuetext={time(at)} onChange={(e) => { audio.current!.currentTime = Number(e.target.value); setAt(Number(e.target.value)); }} className="w-full accent-violet" />
        <span className="shrink-0 text-sm tabular-nums text-mute">{time(at)} / {time(length)}</span>
      </div>
      <p role="status" className="mt-3 text-sm text-red empty:hidden">{failed ? t("error") : ""}</p>
    </div>
  );
}
