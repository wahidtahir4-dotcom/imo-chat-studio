import { useMemo } from "react";
import type { CallType } from "./types";

export function Waveform({ seed = 3, played = false, out = false }: { seed?: number; played?: boolean; out?: boolean }) {
  const bars = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < 34; i++) {
      const v = Math.abs(Math.sin(seed * 1.7 + i * 0.55)) * 0.7 + Math.abs(Math.cos(i * 1.3 + seed)) * 0.3;
      arr.push(Math.max(4, Math.round(v * 22)));
    }
    return arr;
  }, [seed]);
  return (
    <div className="wave" aria-hidden>
      {bars.map((h, i) => (
        <i
          key={i}
          style={{ height: h }}
          className={played ? (out ? "played-out" : "played-in") : undefined}
        />
      ))}
    </div>
  );
}

const PHONE =
  "M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z";

export function CallIcon({ type, size = 30 }: { type: CallType; size?: number }) {
  const missed = type === "missed" || type === "blocked";
  const color = missed ? "#f64f44" : "#111";
  if (type === "video") {
    return (
      <svg width={size} height={size} viewBox="0 0 32 32">
        <path fill={color} d="M4 9a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9z" />
        <path fill={color} d="M17 11l10-5v20l-10-5v-10z" />
      </svg>
    );
  }
  const incomingLike = missed || type === "incoming";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {type === "unanswered" || type === "canceled" ? (
        <>
          <g transform="translate(6.4,5.2) scale(0.9)">
            <path fill="#111" d={PHONE} />
            <path d="M15 4l5 0 0 5M20 4l-5 5" stroke="#111" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      ) : missed ? (
        <>
          <g transform="translate(6.4,5.2) scale(0.9)">
            <path fill={color} d={PHONE} />
            <path d="M15 4v5.5M15 9.5H20M20 4L15 9.5" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </>
      ) : incomingLike ? (
        <>
          <g transform="translate(8.5,2.5) scale(0.82)"><path fill={color} d={PHONE} /></g>
          <path d="M10.5 26.5H4.5v-6M4.5 26.5L11 20" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : (
        <>
          <g transform="translate(1,8) scale(0.9)"><path fill={color} d={PHONE} /></g>
          <path d="M21 4h8v8M29 4l-8.5 8.5" stroke={color} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

export function PersonAvatar({ verified }: { verified?: boolean }) {
  return (
    <div className="avatar">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff">
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5v.5H4z" />
      </svg>
      {verified && <span className="badge">✓</span>}
    </div>
  );
}

export function MyAvatar({ src, name }: { src?: string; name: string }) {
  if (src) {
    return (
      <div className="avatar">
        <img src={src} alt={name} />
      </div>
    );
  }
  const initial = (name || "আ").trim().slice(0, 1);
  return (
    <div className="avatar my-initial" aria-label={name}>
      {initial}
    </div>
  );
}

export function ContactAvatar({ src, name, verified }: { src?: string; name: string; verified?: boolean }) {
  if (src) {
    return (
      <div className="avatar">
        <img src={src} alt={name} />
        {verified && <span className="badge">✓</span>}
      </div>
    );
  }
  return <PersonAvatar verified={verified} />;
}
