"use client";

import {
  PauseIcon,
  PlayIcon,
  TrackNextIcon,
  TrackPreviousIcon,
} from "@radix-ui/react-icons";
import { useRef, useState } from "react";

import { tracks, type Track } from "@/lib/music-data";

const buttonClass =
  "flex h-14 w-14 items-center justify-center border-r border-neutral-200 text-ink transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-link";

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function trackNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function Waveform({
  track,
  time,
  onSeek,
}: {
  track: Track;
  time: number;
  onSeek: (seconds: number) => void;
}) {
  const { peaks, duration } = track;
  const playedBars = (time / duration) * peaks.length;

  return (
    <div className="relative h-28 w-full rounded-xs has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-link tablet:h-40">
      <svg
        aria-hidden
        viewBox={`0 0 ${peaks.length} 100`}
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        {peaks.map((peak, index) => {
          // Squared so quiet and loud parts look different: most beats sit near the top.
          const height = Math.max(2, peak ** 2 / 100);
          return (
            <rect
              key={index}
              x={index + 0.2}
              y={(100 - height) / 2}
              width={0.6}
              height={height}
              className={index < playedBars ? "fill-ink" : "fill-neutral-400"}
            />
          );
        })}
      </svg>
      <input
        type="range"
        aria-label={`Position in ${track.title}`}
        aria-valuetext={`${formatTime(time)} of ${formatTime(duration)}`}
        min={0}
        max={duration}
        step={1}
        value={Math.min(time, duration)}
        onChange={(event) => onSeek(Number(event.target.value))}
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
      />
    </div>
  );
}

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [current, setCurrent] = useState(0);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const track = tracks[current];

  // Safari only allows sound started directly by a tap, so this plays from the
  // click handler instead of waiting for a render.
  function playTrack(index: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = tracks[index].src;
    setCurrent(index);
    setTime(0);
    setFailed(false);
    // Load errors arrive through onError. Skipping quickly also rejects here, harmlessly.
    void audio.play().catch(() => {});
  }

  function toggle() {
    const audio = audioRef.current;
    if (!audio) return;
    if (failed) playTrack(current);
    else if (audio.paused) void audio.play().catch(() => {});
    else audio.pause();
  }

  function seek(seconds: number) {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  }

  function handleEnded() {
    if (current < tracks.length - 1) playTrack(current + 1);
    else seek(0);
  }

  const step = (by: number) =>
    playTrack((current + by + tracks.length) % tracks.length);

  return (
    <section
      aria-label="Music player"
      className="w-full overflow-hidden rounded-sm border border-neutral-200 bg-white"
    >
      <audio
        ref={audioRef}
        src={tracks[0].src}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={handleEnded}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
        onError={() => {
          setPlaying(false);
          setFailed(true);
        }}
      />

      <div className="flex flex-col gap-visual p-5 tablet:p-10">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-sans text-heading text-ink">{track.title}</h2>
          <p className="shrink-0 font-mono text-caption text-ink-muted">
            {trackNumber(current)} / {tracks.length}
          </p>
        </div>
        <Waveform track={track} time={time} onSeek={seek} />
      </div>

      <div className="flex items-center border-y border-neutral-200">
        <button
          type="button"
          aria-label="Previous beat"
          onClick={() => step(-1)}
          className={buttonClass}
        >
          <TrackPreviousIcon />
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={toggle}
          className={buttonClass}
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <button
          type="button"
          aria-label="Next beat"
          onClick={() => step(1)}
          className={buttonClass}
        >
          <TrackNextIcon />
        </button>
        <p
          role={failed ? "alert" : undefined}
          className="ml-auto px-5 font-mono text-caption text-ink-muted tabular-nums tablet:px-10"
        >
          {failed
            ? "Couldn't load this beat"
            : `${formatTime(time)} / ${formatTime(track.duration)}`}
        </p>
      </div>

      <ol className="divide-y divide-neutral-200">
        {tracks.map((item, index) => {
          const selected = index === current;
          return (
            <li key={item.src}>
              <button
                type="button"
                aria-current={selected || undefined}
                onClick={() => (selected ? toggle() : playTrack(index))}
                className={`flex w-full items-center gap-5 px-5 py-4 text-start transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-link tablet:px-10 ${
                  selected ? "bg-neutral-50 text-ink" : "text-ink-soft"
                }`}
              >
                <span className="w-5 font-mono text-caption text-ink-muted">
                  {selected && playing ? (
                    <PauseIcon aria-hidden />
                  ) : (
                    trackNumber(index)
                  )}
                </span>
                <span className="flex-1 font-sans text-body">{item.title}</span>
                <span className="font-mono text-caption text-ink-muted tabular-nums">
                  {formatTime(item.duration)}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
