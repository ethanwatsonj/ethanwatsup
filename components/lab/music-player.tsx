"use client";

import {
  PauseIcon,
  PlayIcon,
  ShuffleIcon,
  TrackNextIcon,
  TrackPreviousIcon,
} from "@radix-ui/react-icons";
import posthog from "posthog-js";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type RefObject,
} from "react";

import { tracks, type Track } from "@/lib/music-data";

/** Past this point, back restarts the beat instead of leaving it. */
const RESTART_AFTER_SECONDS = 3;

const buttonClass =
  "flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-sm transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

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

/** Every beat except one, in random order. */
function shuffledWithout(skipped: number) {
  const order = tracks.map((_, index) => index);
  for (let last = order.length - 1; last > 0; last--) {
    const pick = Math.floor(Math.random() * (last + 1));
    [order[last], order[pick]] = [order[pick], order[last]];
  }
  return order.filter((index) => index !== skipped);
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
  // A layout effect, so a new beat's bars never show the last one's progress.
  useLayoutEffect(() => {
    let frame = 0;
    const draw = () => {
      // Between beats the audio is already on the next one. Wait for its bars.
      if (!audioRef.current?.src.endsWith(track.src)) return;
      const share = Math.min(1, audioRef.current.currentTime / duration);
      const left = 100 - share * 100;
      if (playedRef.current) {
        playedRef.current.style.clipPath = `inset(0 ${left}% 0 0)`;
      }
      if (playing) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [audioRef, duration, playing, time, track]);

  return (
    <div
      ref={boxRef}
      className="relative h-10 min-w-0 flex-1 rounded-xs has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-ring"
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
        <Bars levels={bars} color="bg-foreground" />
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
  const [shuffle, setShuffle] = useState(false);
  // The beats still to come while shuffling, so none repeats until all have played.
  const upcomingRef = useRef<number[]>([]);
  // The beats already heard while shuffling, so back can retrace them.
  const heardRef = useRef<number[]>([]);
  const track = tracks[current];

  // Next.js keeps a page you leave hidden instead of removing it, so the music
  // would play on. Hiding the page runs this cleanup.
  useLayoutEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  // Safari only allows sound started directly by a tap, so this plays from the
  // click handler instead of waiting for a render.
  function playTrack(index: number) {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = tracks[index].src;
    upcomingRef.current = upcomingRef.current.filter((item) => item !== index);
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

  /** Tells PostHog which beat someone started. It only runs on the live site. */
  function countPlay(index: number) {
    if (!posthog.__loaded) return;
    const { src, title } = tracks[index];
    posthog.capture("beat_played", { beat: src, title });
  }

  function pressPlay() {
    // Only from the start, so pausing and resuming is not a new play.
    if (!playing && time === 0) countPlay(current);
    toggle();
  }

  function pickTrack(index: number) {
    if (index === current) {
      pressPlay();
      return;
    }
    countPlay(index);
    playTrack(index);
  }

  function seek(seconds: number) {
    if (audioRef.current) audioRef.current.currentTime = seconds;
    setTime(seconds);
  }

  function toggleShuffle() {
    setShuffle(!shuffle);
    if (shuffle) return;
    heardRef.current = [];
    upcomingRef.current = shuffledWithout(current);
    // Before anything has played, shuffle also starts the music.
    if (audioRef.current?.paused && time === 0) {
      playTrack(upcomingRef.current[0]);
    }
  }

  function playNext() {
    if (!shuffle) {
      playTrack((current + 1) % tracks.length);
      return;
    }
    if (upcomingRef.current.length === 0) {
      upcomingRef.current = shuffledWithout(current);
    }
    heardRef.current.push(current);
    playTrack(upcomingRef.current[0]);
  }

  function playPrevious() {
    const previous = shuffle ? heardRef.current.at(-1) : current - 1;
    const elapsed = audioRef.current?.currentTime ?? 0;
    if (
      elapsed > RESTART_AFTER_SECONDS ||
      previous === undefined ||
      previous < 0
    ) {
      seek(0);
      return;
    }
    if (shuffle) {
      heardRef.current.pop();
      // Next then returns to the beat you came back from.
      upcomingRef.current.unshift(current);
    }
    playTrack(previous);
  }

  // Unlike the next button, the music stops once every beat has played.
  function handleEnded() {
    const finished = shuffle
      ? upcomingRef.current.length === 0
      : current === tracks.length - 1;
    if (finished) seek(0);
    else playNext();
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

      {/* Phones are too narrow for one row, so the bars go above the buttons. */}
      <div className="flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-sm border border-border bg-card p-4 tablet:flex-nowrap tablet:p-3">
        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Back"
            title="Back"
            onClick={playPrevious}
            className={`${buttonClass} text-subtle-foreground`}
          >
            <TrackPreviousIcon />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Play"}
            onClick={pressPlay}
            className={`${buttonClass} bg-secondary text-secondary-foreground`}
          >
            {playing ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            aria-label="Next"
            title="Next"
            onClick={playNext}
            className={`${buttonClass} text-subtle-foreground`}
          >
            <TrackNextIcon />
          </button>
        </div>
        <div className="order-first flex min-w-0 basis-full items-center gap-4 tablet:order-none tablet:flex-1 tablet:basis-auto tablet:gap-6">
          <Waveform
            track={track}
            time={time}
            playing={playing}
            audioRef={audioRef}
            onSeek={seek}
          />
          <p className="shrink-0 font-mono text-caption text-subtle-foreground tabular-nums">
            {formatTime(time)}
          </p>
        </div>
        <button
          type="button"
          aria-label="Shuffle"
          aria-pressed={shuffle}
          title="Shuffle"
          onClick={toggleShuffle}
          className={`${buttonClass} ${
            shuffle
              ? "bg-secondary text-secondary-foreground"
              : "text-subtle-foreground"
          }`}
        >
          <ShuffleIcon />
        </button>
      </div>

      {failed ? (
        <p role="alert" className="font-sans text-body text-muted-foreground">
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
                onClick={() => pickTrack(index)}
                className={`relative flex w-full cursor-pointer items-center gap-4 rounded-sm px-4 py-1.5 text-start transition-colors hover:bg-secondary hover:text-foreground tablet:px-3 focus-visible:outline-2 focus-visible:outline-ring ${
                  selected ? "text-foreground" : "text-subtle-foreground"
                }`}
              >
                {/* The same black block that marks the section in a case study's menu. */}
                {selected && playing ? (
                  <span
                    aria-hidden
                    className="absolute right-full top-1/2 mr-1.5 h-3.5 w-[7px] -translate-y-1/2 rounded-xs bg-black motion-safe:animate-[cursor-blink_360ms_step-end_2] tablet:mr-2"
                  />
                ) : null}
                <span className="flex-1 font-sans text-body">{item.title}</span>
                <span className="shrink-0 font-mono text-caption tabular-nums">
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
