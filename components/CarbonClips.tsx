"use client";

import { memo, useEffect, useRef } from "react";
import { motion } from "motion/react";
import Reveal from "@/components/Reveal";
import {
  useClipPlayer,
  VOICE_OPTIONS,
  type ClipId,
  type ClipPlayback,
} from "@/components/useClipVoice";
import { usePrefersReducedMotion } from "@/components/usePrefersReducedMotion";

const CLIPS: {
  id: ClipId;
  title: string;
  copy: string;
  high: string;
  low: string;
}[] = [
  {
    id: "hair",
    title: "Dry hair in sunlight",
    copy: "A hair dryer draws a lot of power in just a few minutes. Letting your hair dry naturally is gentler on it, too.",
    high: "Hair dryer on",
    low: "Sunlight instead",
  },
  {
    id: "transit",
    title: "Take public transport",
    copy: "Driving alone burns fuel for a single passenger. Sharing a bus or train means fewer cars and cleaner air.",
    high: "Private car",
    low: "Public transport",
  },
  {
    id: "clothes",
    title: "Dry clothes in sunlight",
    copy: "Tumble dryers are among the hungriest appliances at home. Hanging laundry outside is free and helps fabrics last longer.",
    high: "Dryer running",
    low: "Clothesline instead",
  },
  {
    id: "lights",
    title: "Switch lights off",
    copy: "Lights left on in an empty room quietly add to your bill. Flicking the switch on your way out takes one second.",
    high: "Lights left on",
    low: "Lights switched off",
  },
  {
    id: "standby",
    title: "Switch off at the plug",
    copy: "Many devices keep sipping power even on standby. Unplugging them stops that hidden drain overnight.",
    high: "Standby glow",
    low: "Unplugged",
  },
  {
    id: "bottle",
    title: "Carry a refill bottle",
    copy: "Making and shipping disposable bottles creates emissions and litter. One refillable bottle can replace hundreds of them.",
    high: "Single-use bottle",
    low: "Refill bottle",
  },
  {
    id: "cooling",
    title: "Use fan and shade",
    copy: "Running the air conditioner on full puts a heavy load on the grid. A fan and shaded windows can keep you comfortable on milder days.",
    high: "High AC",
    low: "Fan and shade",
  },
  {
    id: "cooking",
    title: "Cover the pot while cooking",
    copy: "An uncovered pot lets heat and steam escape. With a lid in place, your meal is ready sooner and needs less fuel.",
    high: "Open pot",
    low: "Lid on",
  },
];

function Person({
  x,
  y,
  scale = 1,
  shirt = "#c4a06a",
  pants = "#3b463f",
  hair = "#3a2418",
  skin = "#e0b089",
  flip = false,
}: {
  x: number;
  y: number;
  scale?: number;
  shirt?: string;
  pants?: string;
  hair?: string;
  skin?: string;
  flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="46" rx="18" ry="4.5" fill="rgba(0,0,0,0.14)" />
      <path d="M-8 20c-1 10-2 18-2 24h7c1-8 2-16 3-24z" fill={pants} />
      <path d="M8 20c1 10 2 18 2 24h-7c-1-8-2-16-3-24z" fill={pants} />
      <path d="M-11 43h9v4h-10c0-2 0-3 1-4z" fill="#2a211c" />
      <path d="M2 43h9c1 1 1 2 1 4H2z" fill="#2a211c" />
      <path d="M-13 4c0-8 5-12 13-12s13 4 13 12v16c0 4-4 7-13 7s-13-3-13-7z" fill={shirt} />
      <path d="M-13 6c-6 4-8 12-7 18" stroke={skin} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M13 6c6 4 8 12 7 18" stroke={skin} strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="-3.5" y="-8" width="7" height="6" rx="2" fill={skin} />
      <circle cx="0" cy="-18" r="11" fill={skin} />
      <path d="M-11 -20c1-10 8-14 12-13 6 1 11 6 11 13-4-3-8-4-12-3-4 1-8 2-11 3z" fill={hair} />
      <circle cx="-3.5" cy="-18" r="1.2" fill="#2a211c" />
      <circle cx="3.5" cy="-18" r="1.2" fill="#2a211c" />
      <path d="M-3 -13c2 1.6 4 1.6 6 0" stroke="#b56b58" strokeWidth="1.2" fill="none" />
    </g>
  );
}

const SceneArt = memo(function SceneArt({
  id,
  beat,
  animate,
}: {
  id: ClipId;
  beat: "high" | "low";
  animate: boolean;
}) {
  const uid = `${id}-${beat}`;

  if (id === "hair") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#e6ebf0" : "#a9d8f0"} />
            <stop offset="100%" stopColor={beat === "high" ? "#d6dde4" : "#f3ecd2"} />
          </linearGradient>
          <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f0c7a4" />
            <stop offset="100%" stopColor="#d39a72" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-wall)`} />
        {beat === "high" ? (
          <>
            <rect x="0" y="168" width="360" height="52" fill="#d5dbe1" />
            <rect x="18" y="28" width="92" height="118" rx="4" fill="#b9cddb" opacity="0.9" />
            <rect x="28" y="148" width="78" height="16" rx="3" fill="#b8a48f" />
            <Person x={148} y={132} shirt="#6d8f86" hair="#2c1b14" skin="#e0b089" />
            <g transform="translate(188 108)">
              <rect x="0" y="8" width="46" height="16" rx="7" fill="#8a96a3" />
              <rect x="42" y="11" width="18" height="10" rx="3" fill="#66717d" />
              <rect x="10" y="22" width="10" height="22" rx="3" fill="#6f767c" />
              <circle cx="14" cy="16" r="3" fill="#e6ebf0" />
            </g>
            <motion.g
              animate={animate ? { opacity: [0.15, 0.9, 0.15], x: [0, 10, 0] } : { opacity: 0.7, x: 0 }}
              transition={animate ? { duration: 0.7, repeat: Infinity } : { duration: 0 }}
            >
              <path d="M252 118h34" stroke="#d9774f" strokeWidth="2.4" />
              <path d="M252 126h26" stroke="#d9774f" strokeWidth="2.4" />
              <path d="M252 134h30" stroke="#d9774f" strokeWidth="2.4" />
            </motion.g>
          </>
        ) : (
          <>
            <circle cx="292" cy="48" r="28" fill="#ffe08a" />
            <circle cx="292" cy="48" r="40" fill="#ffe08a" opacity="0.22" />
            <rect x="0" y="176" width="360" height="44" fill="#7ea35a" />
            <path d="M0 176c40-18 80-10 120-16 50-8 90 10 140 4 40-4 70 8 100 2v54H0z" fill="#6b944c" />
            <Person x={156} y={138} shirt="#d9c4ae" hair="#2c1b14" />
            <motion.path
              d="M146 118c6-8 16-8 22 0"
              stroke="#2c1b14"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
              animate={animate ? { rotate: [-4, 4, -4] } : { rotate: 0 }}
              transition={animate ? { duration: 1.8, repeat: Infinity } : { duration: 0 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            />
          </>
        )}
      </svg>
    );
  }

  if (id === "transit") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a9d8f0" />
            <stop offset="100%" stopColor="#eef6f4" />
          </linearGradient>
          <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#d46a48" : "#4f9a78"} />
            <stop offset="100%" stopColor={beat === "high" ? "#9a3f2c" : "#2f6b54"} />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-sky)`} />
        <rect y="128" width="360" height="92" fill="#8fbf6a" />
        <rect y="148" width="360" height="72" fill="#7d858d" />
        <path d="M0 168h360" stroke="#d9c46a" strokeWidth="3" strokeDasharray="18 14" />
        <rect x="18" y="96" width="28" height="52" fill="#b4c4cf" />
        <rect x="300" y="84" width="36" height="64" fill="#a3b5c2" />
        <motion.g
          animate={animate ? { x: beat === "high" ? [0, 36, 0] : [0, 24, 0] } : { x: 0 }}
          transition={animate ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
        >
          {beat === "high" ? (
            <>
              <ellipse cx="132" cy="176" rx="62" ry="8" fill="rgba(0,0,0,0.28)" />
              <path d="M62 150h128c8 0 14 6 16 14v8H54v-8c2-8 6-14 8-14z" fill={`url(#${uid}-body)`} />
              <path d="M86 122h78c8 0 16 8 20 20H74c4-12 8-20 12-20z" fill="#c44e34" />
              <path d="M96 128h28v16H90c2-8 4-14 6-16z" fill="#cfe6f2" />
              <path d="M132 128h36c4 4 8 10 10 16h-46z" fill="#b9d7e6" />
              <circle cx="86" cy="172" r="14" fill="#1c1c1c" />
              <circle cx="86" cy="172" r="6" fill="#8d8d8d" />
              <circle cx="178" cy="172" r="14" fill="#1c1c1c" />
              <circle cx="178" cy="172" r="6" fill="#8d8d8d" />
              <rect x="196" y="154" width="10" height="6" rx="1" fill="#ffe08a" />
            </>
          ) : (
            <>
              <ellipse cx="168" cy="178" rx="88" ry="8" fill="rgba(0,0,0,0.28)" />
              <rect x="58" y="108" width="196" height="58" rx="10" fill={`url(#${uid}-body)`} />
              <rect x="70" y="118" width="28" height="22" rx="2" fill="#d7efe4" />
              <rect x="106" y="118" width="28" height="22" rx="2" fill="#d7efe4" />
              <rect x="142" y="118" width="28" height="22" rx="2" fill="#d7efe4" />
              <rect x="178" y="118" width="28" height="22" rx="2" fill="#d7efe4" />
              <rect x="216" y="118" width="24" height="34" rx="2" fill="#cfe6f2" />
              <circle cx="96" cy="172" r="15" fill="#1c1c1c" />
              <circle cx="96" cy="172" r="6" fill="#8d8d8d" />
              <circle cx="214" cy="172" r="15" fill="#1c1c1c" />
              <circle cx="214" cy="172" r="6" fill="#8d8d8d" />
              <rect x="78" y="112" width="48" height="6" rx="2" fill="#f0d2b0" />
            </>
          )}
        </motion.g>
      </svg>
    );
  }

  if (id === "clothes") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#e6ebf0" : "#9ec7de"} />
            <stop offset="100%" stopColor={beat === "high" ? "#d6dde4" : "#d7e8c8"} />
          </linearGradient>
          <radialGradient id={`${uid}-drum`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#4a433c" />
            <stop offset="100%" stopColor="#1c1916" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-bg)`} />
        {beat === "high" ? (
          <>
            <rect x="0" y="176" width="360" height="44" fill="#d5dbe1" />
            <rect x="36" y="48" width="54" height="90" fill="#c3ccd5" />
            <rect x="112" y="52" width="136" height="128" rx="12" fill="#aeb6bf" />
            <rect x="124" y="64" width="112" height="18" rx="4" fill="#8f98a2" />
            <circle cx="214" cy="73" r="4" fill="#3f7d62" />
            <circle cx="180" cy="124" r="40" fill="#7b848d" />
            <motion.g
              animate={animate ? { rotate: 360 } : { rotate: 0 }}
              transition={animate ? { duration: 1.15, repeat: Infinity, ease: "linear" } : { duration: 0 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <circle cx="180" cy="124" r="32" fill={`url(#${uid}-drum)`} />
              <path d="M180 100v48M156 124h48" stroke="#8d8d8d" strokeWidth="3" />
              <rect x="164" y="112" width="14" height="18" rx="2" fill="#c4a06a" />
              <rect x="184" y="118" width="16" height="12" rx="2" fill="#8fb7c9" />
            </motion.g>
          </>
        ) : (
          <>
            <circle cx="300" cy="46" r="24" fill="#ffe08a" />
            <rect x="0" y="178" width="360" height="42" fill="#7ea35a" />
            <rect x="42" y="78" width="8" height="104" fill="#6d4528" />
            <rect x="310" y="78" width="8" height="104" fill="#6d4528" />
            <path d="M46 86h268" stroke="#8a5a34" strokeWidth="3" />
            <motion.g
              animate={animate ? { rotate: [-2.5, 2.5, -2.5] } : { rotate: 0 }}
              transition={animate ? { duration: 2, repeat: Infinity } : { duration: 0 }}
              style={{ transformBox: "fill-box", transformOrigin: "top center" }}
            >
              <path d="M78 86h8v10h18l-6 48H72z" fill="#f4efe6" />
              <path d="M148 86h8v10h22l-4 56h-28z" fill="#c4a06a" />
              <path d="M226 86h8v10h20l-5 42h-30z" fill="#6d8f86" />
              <rect x="82" y="84" width="6" height="10" fill="#d9c4ae" />
              <rect x="154" y="84" width="6" height="10" fill="#d9c4ae" />
              <rect x="232" y="84" width="6" height="10" fill="#d9c4ae" />
            </motion.g>
          </>
        )}
      </svg>
    );
  }

  if (id === "lights") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#fbe3a1" : "#c9d1d9"} />
            <stop offset="100%" stopColor={beat === "high" ? "#f2cf7c" : "#b3bdc7"} />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="50%" cy="40%" r="50%">
            <stop offset="0%" stopColor="#ffc93c" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffc93c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="#eef1f4" />
        <rect x="28" y="24" width="304" height="172" fill={`url(#${uid}-room)`} />
        <rect x="28" y="168" width="304" height="28" fill={beat === "high" ? "#d9b56a" : "#9aa5b0"} />
        <rect x="248" y="48" width="64" height="72" fill={beat === "high" ? "#a9d8f0" : "#cfe6f2"} />
        <path d="M248 48h64v72h-64z" fill="none" stroke="#8a6a4f" strokeWidth="3" />
        <rect x="56" y="128" width="54" height="28" rx="3" fill="#6d4528" />
        <rect x="62" y="112" width="42" height="18" rx="3" fill="#8a5a34" />
        <rect x="174" y="24" width="8" height="28" fill="#8a5a34" />
        <path d="M154 52h48l-8 16h-32z" fill={beat === "high" ? "#f0a91e" : "#6b7580"} />
        {beat === "high" ? (
          <motion.ellipse
            cx="178"
            cy="92"
            rx="70"
            ry="48"
            fill={`url(#${uid}-glow)`}
            animate={animate ? { opacity: [0.45, 0.85, 0.45] } : { opacity: 0.7 }}
            transition={animate ? { duration: 1.6, repeat: Infinity } : { duration: 0 }}
          />
        ) : null}
        <rect x="300" y="118" width="18" height="30" rx="3" fill="#ffffff" />
        <rect x="306" y={beat === "high" ? 122 : 132} width="6" height="12" rx="2" fill="#6d4528" />
      </svg>
    );
  }

  if (id === "standby") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8eef3" />
            <stop offset="100%" stopColor="#d9e1e8" />
          </linearGradient>
          <linearGradient id={`${uid}-screen`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#2f5a47" : "#0d0d0d"} />
            <stop offset="100%" stopColor={beat === "high" ? "#1f3d31" : "#090909"} />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-wall)`} />
        <rect x="0" y="176" width="360" height="44" fill="#d5dbe1" />
        <rect x="78" y="168" width="204" height="12" rx="2" fill="#a98463" />
        <rect x="96" y="48" width="168" height="108" rx="8" fill="#3b424a" />
        <rect x="108" y="58" width="144" height="84" rx="3" fill={`url(#${uid}-screen)`} />
        <rect x="168" y="156" width="24" height="12" fill="#4b535c" />
        <rect x="148" y="166" width="64" height="6" rx="2" fill="#4b535c" />
        <rect x="292" y="132" width="28" height="36" rx="3" fill="#ffffff" stroke="#9aa5b0" strokeWidth="1.5" />
        <circle cx="300" cy="146" r="2.2" fill="#6d4528" />
        <circle cx="312" cy="146" r="2.2" fill="#6d4528" />
        <rect x="302" y="156" width="8" height="6" rx="1" fill="#6d4528" />
        {beat === "high" ? (
          <>
            <motion.circle
              cx="180"
              cy="148"
              r="5"
              fill="#e24b4b"
              animate={animate ? { opacity: [0.35, 1, 0.35] } : { opacity: 0.9 }}
              transition={animate ? { duration: 1.1, repeat: Infinity } : { duration: 0 }}
            />
            <path d="M292 168c-18 8-48 10-78 4" stroke="#8a5a34" strokeWidth="3" fill="none" />
            <rect x="268" y="148" width="16" height="10" rx="2" fill="#c4a06a" />
          </>
        ) : (
          <>
            <circle cx="180" cy="148" r="4" fill="#4b535c" />
            <path d="M250 168h28" stroke="#8a5a34" strokeWidth="3" />
            <rect x="228" y="160" width="22" height="14" rx="2" fill="#c4a06a" />
            <rect x="222" y="163" width="8" height="3" fill="#8a5a34" />
            <rect x="222" y="168" width="8" height="3" fill="#8a5a34" />
          </>
        )}
      </svg>
    );
  }

  if (id === "bottle") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eef5f0" />
            <stop offset="100%" stopColor="#dcebe1" />
          </linearGradient>
          <linearGradient id={`${uid}-plastic`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#a9d6ee" />
            <stop offset="45%" stopColor="#6fb4da" />
            <stop offset="100%" stopColor="#3f8db5" />
          </linearGradient>
          <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e8d3b0" />
            <stop offset="40%" stopColor="#c4a06a" />
            <stop offset="100%" stopColor="#8a5a34" />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-wall)`} />
        <rect x="0" y="168" width="360" height="52" fill="#d5dbe1" />
        <ellipse cx="180" cy="172" rx="78" ry="10" fill="rgba(0,0,0,0.12)" />
        {beat === "high" ? (
          <motion.g
            animate={animate ? { y: [0, 8, 0], rotate: [0, 10, 0] } : { y: 0, rotate: 0 }}
            transition={animate ? { duration: 1.8, repeat: Infinity } : { duration: 0 }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <path d="M158 58h28l6 14v78c0 8-6 14-14 14h-12c-8 0-14-6-14-14V72z" fill={`url(#${uid}-plastic)`} />
            <rect x="164" y="42" width="16" height="18" rx="2" fill="#2f7fb0" />
            <rect x="154" y="96" width="36" height="22" fill="#f4efe6" opacity="0.7" />
            <path d="M168 70c6 18 6 48 0 72" stroke="#ffffff" strokeWidth="3" opacity="0.45" />
          </motion.g>
        ) : (
          <motion.g
            animate={animate ? { y: [0, -5, 0] } : { y: 0 }}
            transition={animate ? { duration: 1.6, repeat: Infinity } : { duration: 0 }}
          >
            <rect x="148" y="62" width="48" height="102" rx="16" fill={`url(#${uid}-steel)`} />
            <rect x="160" y="42" width="24" height="24" rx="4" fill="#6d4528" />
            <rect x="166" y="34" width="12" height="10" rx="2" fill="#8a5a34" />
            <path d="M160 86c8 28 8 52 0 70" stroke="#f6efe4" strokeWidth="3" opacity="0.35" />
            <Person x={248} y={128} scale={0.92} shirt="#6d8f86" />
          </motion.g>
        )}
      </svg>
    );
  }

  if (id === "cooling") {
    return (
      <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`${uid}-room`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={beat === "high" ? "#dbe9f3" : "#f1f6ee"} />
            <stop offset="100%" stopColor={beat === "high" ? "#c8dbe9" : "#e1ecdc"} />
          </linearGradient>
        </defs>
        <rect width="360" height="220" fill={`url(#${uid}-room)`} />
        <rect x="0" y="176" width="360" height="44" fill="#d5dbe1" />
        {beat === "high" ? (
          <>
            <rect x="248" y="36" width="84" height="96" fill="#9fb3c2" />
            <path d="M248 36h84v96h-84z" fill="none" stroke="#6f8494" strokeWidth="3" />
            <rect x="214" y="48" width="96" height="42" rx="5" fill="#ffffff" stroke="#9fb3c2" strokeWidth="1.5" />
            <rect x="224" y="58" width="76" height="8" rx="2" fill="#9eb4c0" />
            <rect x="224" y="72" width="76" height="6" rx="2" fill="#9eb4c0" />
            <motion.g
              animate={animate ? { x: [0, -12, 0], opacity: [0.4, 1, 0.4] } : { x: 0, opacity: 0.8 }}
              transition={animate ? { duration: 1.2, repeat: Infinity } : { duration: 0 }}
            >
              <path d="M208 64h-42" stroke="#3f8fc4" strokeWidth="3" />
              <path d="M208 76h-34" stroke="#3f8fc4" strokeWidth="3" />
              <path d="M208 88h-28" stroke="#3f8fc4" strokeWidth="3" />
            </motion.g>
            <Person x={92} y={138} shirt="#c45b3a" />
          </>
        ) : (
          <>
            <rect x="236" y="28" width="96" height="108" fill="#8fb7c9" />
            <path d="M236 28h96v108h-96z" fill="none" stroke="#8a6a4f" strokeWidth="3" />
            <path d="M284 28v108" stroke="#8a6a4f" strokeWidth="2" />
            <path d="M228 28c18 8 28 8 46 0v18c-16 8-30 8-46 0z" fill="#c4a06a" />
            <motion.g
              animate={animate ? { rotate: 360 } : { rotate: 0 }}
              transition={animate ? { duration: 1.05, repeat: Infinity, ease: "linear" } : { duration: 0 }}
              style={{ transformBox: "fill-box", transformOrigin: "center" }}
            >
              <circle cx="156" cy="112" r="10" fill="#8a5a34" />
              <ellipse cx="156" cy="78" rx="8" ry="26" fill="#4f8f7a" />
              <ellipse cx="156" cy="146" rx="8" ry="26" fill="#6aa894" />
              <ellipse cx="122" cy="112" rx="26" ry="8" fill="#4f8f7a" />
              <ellipse cx="190" cy="112" rx="26" ry="8" fill="#6aa894" />
            </motion.g>
            <rect x="150" y="148" width="12" height="28" fill="#6d4528" />
            <rect x="136" y="174" width="40" height="6" rx="2" fill="#4a4038" />
            <Person x={72} y={138} shirt="#6d8f86" />
          </>
        )}
      </svg>
    );
  }

  const high = beat === "high";
  return (
    <svg viewBox="0 0 360 220" className="clip-svg" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={high ? "#f6e6dc" : "#e6f2ea"} />
          <stop offset="100%" stopColor={high ? "#eed8cb" : "#d5e9dc"} />
        </linearGradient>
        <linearGradient id={`${uid}-pot`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c9d1d8" />
          <stop offset="40%" stopColor="#eef1f4" />
          <stop offset="100%" stopColor="#9aa5b0" />
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill={`url(#${uid}-wall)`} />
      <g transform="translate(0 16)">
        <rect x="70" y="52" width="70" height="5" rx="2" fill="#a98463" />
        <rect x="80" y="30" width="16" height="22" rx="3" fill="#e0a458" />
        <rect x="102" y="36" width="14" height="16" rx="3" fill="#6d8f86" />
        <rect x="121" y="32" width="12" height="20" rx="3" fill="#c45b3a" />
      </g>
      <rect x="0" y="176" width="360" height="44" fill="#c9b8a6" />
      <rect x="0" y="172" width="360" height="8" fill="#8f7d6c" />
      <rect x="110" y="158" width="140" height="14" rx="4" fill="#3b424a" />
      <circle cx="236" cy="165" r="3.5" fill="#c9d1d8" />
      <path d="M140 158v-11h80v11" fill="none" stroke="#3b424a" strokeWidth="3" />
      <motion.g
        animate={animate ? { scaleY: [1, 1.25, 0.95, 1.15, 1] } : { scaleY: 1 }}
        transition={animate ? { duration: 0.8, repeat: Infinity } : { duration: 0 }}
        style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
      >
        {(high ? [146, 163, 180, 197, 214] : [163, 180, 197]).map((x) => (
          <path
            key={x}
            d={high ? `M${x - 7} 158q7-22 14 0z` : `M${x - 5} 158q5-11 10 0z`}
            fill={high ? "#f08a24" : "#4a90d9"}
          />
        ))}
      </motion.g>
      <rect x="118" y="108" width="124" height="8" rx="4" fill="#4b535c" />
      <path d="M132 100h96v38a8 8 0 0 1-8 8h-80a8 8 0 0 1-8-8z" fill={`url(#${uid}-pot)`} stroke="#8a96a3" strokeWidth="1.5" />
      {high ? (
        <>
          <ellipse cx="180" cy="100" rx="48" ry="7" fill="#d9822b" stroke="#8a96a3" strokeWidth="1.5" />
          {[156, 180, 204].map((x, i) => (
            <motion.path
              key={x}
              d={`M${x} 90c-10-10 10-18 0-28s10-18 0-28`}
              stroke="#8a96a3"
              strokeWidth="4"
              strokeLinecap="round"
              fill="none"
              animate={animate ? { y: [6, -12], opacity: [0.2, 0.9, 0] } : { y: 0, opacity: 0.7 }}
              transition={animate ? { duration: 1.6, repeat: Infinity, delay: i * 0.4 } : { duration: 0 }}
            />
          ))}
        </>
      ) : (
        <motion.g
          animate={animate ? { y: [0, -2, 0, 0] } : { y: 0 }}
          transition={animate ? { duration: 1.4, repeat: Infinity } : { duration: 0 }}
        >
          <path d="M130 100q50-30 100 0z" fill="#b7c0c8" stroke="#8a96a3" strokeWidth="1.5" />
          <rect x="128" y="98" width="104" height="5" rx="2.5" fill="#8a96a3" />
          <rect x="171" y="77" width="18" height="9" rx="4" fill="#4b535c" />
        </motion.g>
      )}
    </svg>
  );
});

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

function ClipCard({
  clip,
  index,
  playback,
  onToggle,
  onPause,
}: {
  clip: (typeof CLIPS)[number];
  index: number;
  playback: ClipPlayback | null;
  onToggle: (id: ClipId) => void;
  onPause: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const status = playback?.status ?? "idle";
  const playing = status === "playing";
  const showLow = playback?.beat === "low";
  const animate = playing && !reduceMotion;
  const action = playing ? "Pause" : status === "ended" ? "Replay" : "Play";
  const fade = { duration: reduceMotion || !showLow ? 0 : 0.4 };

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
          <div className="clip-layer">
            <SceneArt id={clip.id} beat="high" animate={animate && !showLow} />
            <p className="clip-beat">{clip.high}</p>
          </div>
          <motion.div
            className="clip-layer"
            initial={false}
            animate={{ opacity: showLow ? 1 : 0 }}
            transition={fade}
          >
            <SceneArt id={clip.id} beat="low" animate={animate && showLow} />
            <p className="clip-beat clip-beat-low">{clip.low}</p>
          </motion.div>
          <button
            type="button"
            className={`clip-control${playing || status === "ended" ? " is-docked" : ""}`}
            aria-label={`${action}: ${clip.title}`}
            onClick={() => onToggle(clip.id)}
          >
            <span className="clip-control-icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {ICONS[playing ? "pause" : status === "ended" ? "replay" : "play"]}
              </svg>
            </span>
          </button>
          {playback && status !== "ended" ? (
            <div className="clip-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${playback.progress})` }} />
            </div>
          ) : null}
        </div>
        <h3 className="cine-card-title">{clip.title}</h3>
        <p className="cine-card-copy">{clip.copy}</p>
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
              Choose a voice, then press play on any clip.
            </p>
          </div>
        </Reveal>
        <div className="clip-grid">
          {CLIPS.map((clip, index) => (
            <ClipCard
              key={clip.id}
              clip={clip}
              index={index}
              playback={playback?.id === clip.id ? playback : null}
              onToggle={toggle}
              onPause={pause}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
