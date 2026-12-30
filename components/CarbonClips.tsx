"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import {
  useClipPlayer,
  VOICE_OPTIONS,
  type ClipPlayback,
} from "@/components/useClipVoice";
import { STORIES, storyPoster, storyVideo, type Story, type StoryId } from "@/lib/stories";

const ICONS = {
  play: <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" />,
  pause: (
    <g fill="currentColor">
      <rect x="6" y="5" width="4.5" height="14" rx="1.2" />
      <rect x="13.5" y="5" width="4.5" height="14" rx="1.2" />
    </g>
  ),
  replay: (
    <path
      d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4v4.5H9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

function formatDuration(seconds: number) {
  const total = Math.round(seconds);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function ClipCard({
  story,
  index,
  playback,
  onToggle,
  onPause,
}: {
  story: Story;
  index: number;
  playback: ClipPlayback | null;
  onToggle: (id: StoryId, video: HTMLVideoElement) => void;
  onPause: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const status = playback?.status ?? "idle";
  const playing = status === "playing";
  const action = playing ? "Pause" : status === "ended" ? "Replay" : "Play";
  const transcriptId = `story-${story.id}-transcript`;

  useEffect(() => {
    const node = stageRef.current;
    if (!node || !playing) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting) onPause();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, [playing, onPause]);

  return (
    <Reveal delay={index * 60}>
      <article className="clip-card">
        <div ref={stageRef} className="clip-stage">
          <video
            ref={videoRef}
            className="clip-video"
            src={storyVideo(story.id)}
            poster={storyPoster(story.id)}
            width={1280}
            height={720}
            muted
            playsInline
            preload="none"
            aria-hidden="true"
            tabIndex={-1}
          />
          <button
            type="button"
            className={`clip-control${playback ? " is-docked" : ""}`}
            aria-label={`${action}: ${story.title}`}
            aria-describedby={transcriptId}
            onClick={() => {
              if (videoRef.current) onToggle(story.id, videoRef.current);
            }}
          >
            <span className="clip-control-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {ICONS[playing ? "pause" : status === "ended" ? "replay" : "play"]}
              </svg>
            </span>
          </button>
          {status === "idle" ? (
            <span className="clip-duration">{formatDuration(story.duration)}</span>
          ) : null}
          {playback?.caption ? (
            <p className="clip-caption" aria-hidden="true">
              <span>{playback.caption}</span>
            </p>
          ) : null}
          {playback && status !== "ended" ? (
            <div className="clip-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${playback.progress})` }} />
            </div>
          ) : null}
        </div>
        <h3 className="cine-card-title">{story.title}</h3>
        <p className="cine-card-copy">{story.summary}</p>
        <p id={transcriptId} hidden>
          {story.captions.map((caption) => caption.text).join(" ")}
        </p>
      </article>
    </Reveal>
  );
}

export default function CarbonClips() {
  const { voice, playback, toggle, pause, chooseVoice } = useClipPlayer();

  return (
    <section id="reduce" className="cine-panel scroll-mt-0">
      <div className="cine-panel-inner">
        <Reveal>
          <p className="cine-kicker">Reduce</p>
          <h2 className="cine-heading">Everyday swaps that use less carbon</h2>
          <p className="cine-body">
            Small changes at home and on the road add up over time. These habits
            are separate from carbon credits, but they are an easy place to start.
          </p>
          <div className="clip-voice" role="group" aria-label="Narration voice">
            {VOICE_OPTIONS.map((option) => (
              <button
                key={option.id}
                type="button"
                className="btn-cine-ghost btn-compact clip-voice-option"
                aria-pressed={voice === option.id}
                onClick={() => chooseVoice(option.id)}
              >
                {option.label}
              </button>
            ))}
            <p className="clip-voice-status">
              Choose a voice, then press play on any story.
            </p>
          </div>
        </Reveal>
        <div className="clip-grid">
          {STORIES.map((story, index) => (
            <ClipCard
              key={story.id}
              story={story}
              index={index}
              playback={playback?.id === story.id ? playback : null}
              onToggle={toggle}
              onPause={pause}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
