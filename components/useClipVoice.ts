"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type ClipId =
  | "hair"
  | "transit"
  | "clothes"
  | "lights"
  | "standby"
  | "bottle"
  | "cooling"
  | "short-trip";

type VoiceId = "female" | "male";
export type VoiceChoice = VoiceId | "off";

export const VOICE_OPTIONS: { id: VoiceChoice; label: string }[] = [
  { id: "female", label: "Female voice" },
  { id: "male", label: "Male voice" },
  { id: "off", label: "No voice" },
];

// Seconds in each recording: [switch to the second scene, total length].
const TIMINGS: Record<VoiceId, Record<ClipId, [number, number]>> = {
  female: {
    hair: [2.58, 6.08],
    transit: [2.75, 6.74],
    clothes: [2.66, 6.34],
    lights: [3.54, 6.44],
    standby: [2.83, 6.33],
    bottle: [2.46, 6.62],
    cooling: [4.02, 7.38],
    "short-trip": [2.31, 7.24],
  },
  male: {
    hair: [2.91, 6.69],
    transit: [3, 7.43],
    clothes: [3, 7.03],
    lights: [3.97, 7.27],
    standby: [3.05, 6.91],
    bottle: [2.76, 7.58],
    cooling: [4.37, 8.14],
    "short-trip": [2.47, 7.71],
  },
};

export type ClipPlayback = {
  id: ClipId;
  status: "playing" | "paused" | "ended";
  beat: "high" | "low";
  progress: number;
};

type Session = {
  id: ClipId;
  switchAt: number;
  duration: number;
  time: number;
  lastTick: number;
  useAudio: boolean;
  playing: boolean;
  ended: boolean;
};

export function useClipPlayer() {
  const [voice, setVoice] = useState<VoiceChoice>("female");
  const [playback, setPlayback] = useState<ClipPlayback | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const sessionRef = useRef<Session | null>(null);
  const frameRef = useRef(0);

  const publish = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    const next: ClipPlayback = {
      id: session.id,
      status: session.ended ? "ended" : session.playing ? "playing" : "paused",
      beat: session.time >= session.switchAt ? "low" : "high",
      progress: Math.floor(Math.min(1, session.time / session.duration) * 50) / 50,
    };
    setPlayback((current) =>
      current &&
      current.id === next.id &&
      current.status === next.status &&
      current.beat === next.beat &&
      current.progress === next.progress
        ? current
        : next,
    );
  }, []);

  const finish = useCallback(() => {
    const session = sessionRef.current;
    if (!session) return;
    cancelAnimationFrame(frameRef.current);
    session.playing = false;
    session.ended = true;
    session.time = session.duration;
    publish();
  }, [publish]);

  const startClock = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    const tick = (now: number) => {
      const session = sessionRef.current;
      if (!session?.playing) return;
      if (session.useAudio && audioRef.current) {
        session.time = audioRef.current.currentTime;
      } else {
        session.time += Math.max(0, now - session.lastTick) / 1000;
        if (session.time >= session.duration) {
          finish();
          return;
        }
      }
      session.lastTick = now;
      publish();
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
  }, [finish, publish]);

  const run = useCallback(
    (session: Session) => {
      session.playing = true;
      session.lastTick = performance.now();
      const audio = audioRef.current;
      if (session.useAudio && audio) {
        audio.play().catch((error: unknown) => {
          // Pausing or switching clips interrupts a pending play request.
          if (error instanceof DOMException && error.name === "AbortError") return;
          session.useAudio = false;
          session.lastTick = performance.now();
        });
      }
      publish();
      startClock();
    },
    [publish, startClock],
  );

  const pause = useCallback(() => {
    const session = sessionRef.current;
    if (!session?.playing) return;
    session.playing = false;
    cancelAnimationFrame(frameRef.current);
    audioRef.current?.pause();
    publish();
  }, [publish]);

  const start = useCallback(
    (id: ClipId, choice: VoiceChoice) => {
      audioRef.current?.pause();
      const [switchAt, duration] = TIMINGS[choice === "off" ? "female" : choice][id];
      const session: Session = {
        id,
        switchAt,
        duration,
        time: 0,
        lastTick: 0,
        useAudio: choice !== "off",
        playing: false,
        ended: false,
      };
      sessionRef.current = session;

      if (choice !== "off") {
        const audio = (audioRef.current ??= new Audio());
        audio.onended = () => {
          if (sessionRef.current === session && session.useAudio) finish();
        };
        audio.onerror = () => {
          session.useAudio = false;
          session.lastTick = performance.now();
        };
        audio.src = `/audio/clips/${choice}/${id}.mp3`;
      }
      run(session);
    },
    [finish, run],
  );

  const toggle = useCallback(
    (id: ClipId) => {
      const session = sessionRef.current;
      if (session?.id !== id || session.ended) start(id, voice);
      else if (session.playing) pause();
      else run(session);
    },
    [pause, run, start, voice],
  );

  const chooseVoice = useCallback(
    (choice: VoiceChoice) => {
      if (choice === voice) return;
      setVoice(choice);
      const session = sessionRef.current;
      if (!session || session.ended) return;
      if (session.playing) {
        start(session.id, choice);
      } else {
        // The next press starts over with the newly chosen voice.
        sessionRef.current = null;
        setPlayback(null);
      }
    },
    [start, voice],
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
      cancelAnimationFrame(frameRef.current);
      const audio = audioRef.current;
      if (audio) {
        audio.onended = null;
        audio.onerror = null;
        audio.pause();
      }
      sessionRef.current = null;
    };
  }, [pause]);

  return { voice, playback, toggle, pause, chooseVoice };
}
