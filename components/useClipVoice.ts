"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getStory, storyAudio, type Story, type StoryId } from "@/lib/stories";

type VoiceId = "female" | "male";
export type VoiceChoice = VoiceId | "off";

export const VOICE_OPTIONS: { id: VoiceChoice; label: string }[] = [
  { id: "female", label: "Female voice" },
  { id: "male", label: "Male voice" },
  { id: "off", label: "No voice" },
];

export type ClipPlayback = {
  id: StoryId;
  status: "playing" | "paused" | "ended";
  caption: string | null;
  progress: number;
};

type Session = {
  story: Story;
  video: HTMLVideoElement;
  time: number;
  lastTick: number;
  useAudio: boolean;
  /** True when the video cannot play and a plain timer drives the story. */
  noVideo: boolean;
  playing: boolean;
  ended: boolean;
};

const SEEK_DRIFT = 0.25;
const NUDGE_DRIFT = 0.08;

const isAbort = (error: unknown) =>
  error instanceof DOMException && error.name === "AbortError";

function seek(media: HTMLMediaElement, time: number) {
  if (Math.abs(media.currentTime - time) > 0.01) media.currentTime = time;
}

export function useClipPlayer() {
  const [voice, setVoice] = useState<VoiceChoice>("female");
  const [playback, setPlayback] = useState<ClipPlayback | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<Session | null>(null);
  const frameRef = useRef(0);

  const publish = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const { story, time } = session;
    const cue = session.ended
      ? undefined
      : story.captions.find((c) => time >= c.start && time < c.end);
    const next: ClipPlayback = {
      id: story.id,
      status: session.ended ? "ended" : session.playing ? "playing" : "paused",
      caption: cue?.text ?? null,
      progress: Math.floor(Math.min(1, time / story.duration) * 120) / 120,
    };
    setPlayback((current) =>
      current &&
      current.id === next.id &&
      current.status === next.status &&
      current.caption === next.caption &&
      current.progress === next.progress
        ? current
        : next,
    );
  }, []);

  const halt = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    const session = sessionRef.current;
    if (!session) return;
    session.playing = false;
    session.video.pause();
    audioRef.current?.pause();
  }, []);

  const finish = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    halt();
    session.ended = true;
    session.time = session.story.duration;
    publish();
  }, [halt, publish]);

  const playAudio = useCallback((session: Session) => {
    const audio = audioRef.current;
    if (!session.useAudio || !audio) return;
    const src = audio.src;
    audio.playbackRate = 1;
    seek(audio, session.time);
    audio.play().catch((error: unknown) => {
      // Pausing or switching tracks interrupts a pending play request.
      if (isAbort(error) || audio.src !== src) return;
      session.useAudio = false;
    });
  }, []);

  const startClock = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    const tick = (now: number) => {
      const session = sessionRef.current;
      if (!session?.playing) return;
      const { video } = session;
      const audio = session.useAudio ? audioRef.current : null;
      const elapsed = Math.max(0, now - session.lastTick) / 1000;
      session.lastTick = now;

      if (session.noVideo) {
        session.time = audio ? audio.currentTime : session.time + elapsed;
      } else {
        session.time = video.currentTime;
        if (audio) {
          const stalled = video.seeking || video.readyState < 3;
          if (stalled) {
            // Hold the voice while the picture buffers.
            if (!audio.paused && audio.currentTime > session.time + 0.25) audio.pause();
          } else if (audio.paused) {
            if (!audio.ended) playAudio(session);
          } else if (!audio.seeking && audio.readyState >= 3) {
            const drift = audio.currentTime - session.time;
            if (Math.abs(drift) > SEEK_DRIFT) {
              audio.playbackRate = 1;
              audio.currentTime = session.time;
            } else if (Math.abs(drift) > NUDGE_DRIFT) {
              audio.playbackRate = drift > 0 ? 0.94 : 1.06;
            } else if (Math.abs(drift) < 0.03) {
              audio.playbackRate = 1;
            }
          }
        }
      }

      const done = session.noVideo
        ? session.time >= session.story.duration || Boolean(audio?.ended)
        : video.ended;
      if (done) {
        finish();
        return;
      }
      publish();
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [finish, playAudio, publish]);

  const run = useCallback(
    (session: Session) => {
      session.playing = true;
      session.lastTick = performance.now();
      // Both start inside the click handler, which mobile browsers require.
      if (!session.noVideo) {
        session.video.muted = true;
        session.video.play().catch((error: unknown) => {
          if (isAbort(error) || sessionRef.current !== session) return;
          session.noVideo = true;
          session.lastTick = performance.now();
        });
      }
      playAudio(session);
      publish();
      startClock();
    },
    [playAudio, publish, startClock],
  );

  const pause = useCallback(() => {
    const session = sessionRef.current;
    if (!session?.playing) return;
    halt();
    if (!session.noVideo) session.time = session.video.currentTime;
    publish();
  }, [halt, publish]);

  const loadVoice = useCallback((session: Session, choice: VoiceChoice) => {
    audioRef.current?.pause();
    session.useAudio = choice !== "off";
    if (choice === "off") return;
    const audio = (audioRef.current ??= new Audio());
    audio.onerror = () => {
      session.useAudio = false;
    };
    audio.src = storyAudio(session.story.id, choice);
    seek(audio, session.time);
  }, []);

  const toggle = useCallback(
    (id: StoryId, video: HTMLVideoElement) => {
      const current = sessionRef.current;
      if (current?.story.id === id && !current.ended) {
        if (current.playing) pause();
        else run(current);
        return;
      }
      halt();
      // Resetting a previous video brings its poster back.
      if (current && current.video !== video) current.video.load();
      if (video.error) video.load();
      const session: Session = {
        story: getStory(id),
        video,
        time: 0,
        lastTick: 0,
        useAudio: false,
        noVideo: false,
        playing: false,
        ended: false,
      };
      sessionRef.current = session;
      seek(video, 0);
      loadVoice(session, voice);
      run(session);
    },
    [halt, loadVoice, pause, run, voice],
  );

  const chooseVoice = useCallback(
    (choice: VoiceChoice) => {
      if (choice === voice) return;
      setVoice(choice);
      const session = sessionRef.current;
      if (!session || session.ended) return;
      if (session.playing && !session.noVideo) session.time = session.video.currentTime;
      loadVoice(session, choice);
      if (session.playing) playAudio(session);
    },
    [loadVoice, playAudio, voice],
  );

  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") pause();
    };
    window.addEventListener("pagehide", pause);
    document.addEventListener("visibilitychange", onHide);
    return () => {
      window.removeEventListener("pagehide", pause);
      document.removeEventListener("visibilitychange", onHide);
      halt();
      if (audioRef.current) audioRef.current.onerror = null;
      sessionRef.current = null;
    };
  }, [halt, pause]);

  return { voice, playback, toggle, pause, chooseVoice };
}
