"use client";

import { PauseIcon, PlayIcon } from "@radix-ui/react-icons";
import { useEffect, useMemo, useRef, useState, type RefObject } from "react";

import { tracks, type Track } from "@/lib/music-data";

function formatTime(seconds: number) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

// Matches the w-1 bars and gap-0.5 below.
const BAR_WIDTH = 4;
const BAR_GAP = 2;

/** Averages the levels down to one per bar, so bars keep their size at any width. */
function levelsFor(levels: readonly number[], count: number) {
  return Array.from({ length: count }, (_, index) => {
    const part = levels.slice(
      Math.floor((index * levels.length) / count),
      Math.ceil(((index + 1) * levels.length) / count),
    );
    return part.reduce((sum, level) => sum + level, 0) / part.length;
  });
}

function Bars({ levels, color }: { levels: readonly number[]; color: string }) {
  return levels.map((level, index) => (
    <span
      key={index}
      className={`min-h-1 w-1 shrink-0 rounded-xs ${color}`}
      // Squared to make the quiet and loud parts stand apart.
      style={{ height: `${level ** 2 / 100}%` }}
    />
  ));
}

function Waveform({
  track,
  time,
  playing,
  audioRef,
  onSeek,
}: {
  track: Track;
  time: number;
  playing: boolean;
  audioRef: RefObject<HTMLAudioElement | null>;
  onSeek: (seconds: number) => void;
}) {
  const { levels, duration } = track;
  const boxRef = useRef<HTMLDivElement>(null);
  const playedRef = useRef<HTMLDivElement>(null);
  const [barCount, setBarCount] = useState(0);
  const bars = useMemo(() => levelsFor(levels, barCount), [levels, barCount]);

  // Wider screens get more bars, not wider gaps.
  useEffect(() => {
    if (!boxRef.current) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width } = entry.contentRect;
      setBarCount(Math.floor((width + BAR_GAP) / (BAR_WIDTH + BAR_GAP)));
    });
    observer.observe(boxRef.current);
    return () => observer.disconnect();
  }, []);

  // The browser reports the time only about four times a second, so while playing
  // this reads it every frame to fill the bars smoothly from left to right.
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      const seconds = audioRef.current?.currentTime ?? 0;
      const left = 100 - Math.min(100, (seconds / duration) * 100);
      if (playedRef.current) {
        playedRef.current.style.clipPath = `inset(0 ${left}% 0 0)`;
      }
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [audioRef, duration, playing, time]);

  return (
    <div
      ref={boxRef}
      className="relative h-10 min-w-0 flex-1 rounded-xs has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-link"
    >
      <div
        aria-hidden
        className="absolute inset-y-0 left-0 flex items-center gap-0.5"
      >
        <Bars levels={bars} color="bg-neutral-400" />
      </div>
      <div
        ref={playedRef}
        aria-hidden
        className="absolute inset-y-0 left-0 flex items-center gap-0.5 [clip-path:inset(0_100%_0_0)]"
      >
        <Bars levels={bars} color="bg-ink" />
      </div>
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

  return (
    <section
      aria-label="Music player"
      className="flex w-full max-w-measure flex-col gap-6"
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

      <div className="flex w-full items-center gap-4 tablet:gap-6">
        <button
          type="button"
          aria-label={playing ? "Pause" : "Play"}
          onClick={toggle}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-paper-muted text-ink transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link"
        >
          {playing ? <PauseIcon /> : <PlayIcon />}
        </button>
        <Waveform
          track={track}
          time={time}
          playing={playing}
          audioRef={audioRef}
          onSeek={seek}
        />
        <p className="shrink-0 font-mono text-caption text-ink-muted tabular-nums">
          {formatTime(time)}
        </p>
      </div>

      {failed ? (
        <p role="alert" className="font-sans text-body text-ink-soft">
          Couldn&apos;t load this beat
        </p>
      ) : null}

      <ol className="flex flex-col">
        {tracks.map((item, index) => {
          const selected = index === current;
          return (
            <li key={item.src}>
              <button
                type="button"
                aria-current={selected || undefined}
                onClick={() => (selected ? toggle() : playTrack(index))}
                className={`flex w-full cursor-pointer items-center gap-4 py-2 text-start transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-link ${
                  selected ? "text-ink" : "text-ink-muted"
                }`}
              >
                <span className="flex-1 font-sans text-body">{item.title}</span>
                <span className="font-mono text-caption tabular-nums">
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
