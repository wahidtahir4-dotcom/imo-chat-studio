import { useEffect, useRef, useState } from "react";
import type { ChatMessage, Contact } from "./types";
import { findSticker, fmtDatePill, fmtDur, sortMessages, STICKER_PACKS } from "./types";
import { CallIcon, ContactAvatar, MyAvatar, Waveform } from "./bits";

const QUICK = ["🎁", "💋", "🌹", "❤️", "😭", "😆", "💕"];

function callTitle(m: ChatMessage): string {
  switch (m.callType) {
    case "missed": return "Missed Audio Call";
    case "canceled": return "Canceled";
    case "video": return "Video call";
    default: return "Audio call";
  }
}

function Bubble({
  m, contact, myAvatar, myName, onEdit, editing, playing, onPlay,
}: {
  m: ChatMessage;
  contact: Contact;
  myAvatar?: string;
  myName: string;
  onEdit: (id: string) => void;
  editing: boolean;
  playing: boolean;
  onPlay: (id: string) => void;
}) {
  const out = m.dir === "out";
  const meta = (
    <span className="meta">
      <span className="time">{m.time}</span>
      {out && m.read && <span className="read" />}
    </span>
  );

  let body: React.ReactNode = null;
  if (m.kind === "text") {
    body = (
      <div className={`bubble ${out ? "out" : ""} text-bubble`}>
        <span className="whitespace-pre-wrap break-words">{m.text}</span>
        {meta}
      </div>
    );
  } else if (m.kind === "voice") {
    body = (
      <div className={`bubble ${out ? "out" : ""}`}>
        <div className="voice">
          <button
            type="button"
            className={`play ${playing ? "playing" : ""}`}
            aria-label={playing ? "Pause" : "Play voice"}
            onClick={() => onPlay(m.id)}
          >
            <span className="tri" />
            <span className="pause"><i /><i /></span>
          </button>
          <div className="voice-r">
            <Waveform seed={m.seed || 3} played={playing} out={out} />
            <div className="dur">{fmtDur(m.duration)}</div>
            {meta}
          </div>
        </div>
      </div>
    );
  } else if (m.kind === "call") {
    body = (
      <div className={`bubble ${out ? "out" : ""}`}>
        <div className="call-bubble">
          <div className="call-ico">
            <CallIcon type={m.callType || "audio"} />
          </div>
          <div className="call-text">
            <div className="title">{callTitle(m)}</div>
            <div className="sub">{m.callDuration || "Tap to call again"}</div>
            {meta}
          </div>
        </div>
      </div>
    );
  } else if (m.kind === "image") {
    body = (
      <div className={`bubble ${out ? "out" : ""} photo-bubble`}>
        {m.image ? (
          <img className="photo-img" src={m.image} alt={m.caption || "ছবি"} />
        ) : (
          <div className="photo-empty">🖼️ ছবি নেই</div>
        )}
        {m.caption && <div className="photo-cap">{m.caption}</div>}
        {meta}
      </div>
    );
  } else if (m.kind === "sticker") {
    const st = findSticker(m.stickerId);
    const emoji = m.stickerEmoji || st?.emoji || m.text || "😊";
    const bg = m.stickerBg || st?.bg || "linear-gradient(145deg,#ffe29f,#ffa751)";
    body = (
      <div className="sticker-wrap">
        <div className="sticker-card" style={{ background: bg }}>
          <span className="sticker-emoji">{emoji}</span>
          {(m.stickerLabel || st?.label) && <span className="sticker-label">{m.stickerLabel || st?.label}</span>}
        </div>
        <span className="time-pill">{m.time}</span>
      </div>
    );
  } else {
    body = (
      <div className="big-emoji-wrap">
        <div className="big-emoji">{m.text || "😊"}</div>
        <span className="time-pill">{m.time}</span>
      </div>
    );
  }

  const avatarEl = out ? (
    <MyAvatar src={myAvatar} name={myName} />
  ) : (
    <ContactAvatar src={contact.avatar} name={contact.name} verified={contact.verified} />
  );

  if (m.kind === "emoji" || m.kind === "sticker") {
    return (
      <div
        className={`row ${out ? "out" : "in"} ${editing ? "msg-editing" : ""}`}
        onClick={() => onEdit(m.id)}
        title={editing ? "ক্লিক করলে এডিট হবে" : undefined}
      >
        {body}
      </div>
    );
  }

  return (
    <div
      className={`row ${out ? "out" : "in"} ${editing ? "msg-editing" : ""}`}
      onClick={() => onEdit(m.id)}
      title={editing ? "ক্লিক করলে এডিট হবে" : undefined}
    >
      {!out && avatarEl}
      {body}
      {out && avatarEl}
      {!out && <div className="heart">♡</div>}
    </div>
  );
}

export default function ChatScreen({
  contact, myAvatar, myName, statusTime, battery, speed,
  onBack, onEditContact, onEditMessage, editMode, onSendQuick, onSendSticker, scrollSignal,
  dark, onToggleDark, onToggleEditMode, onAddMessage,
}: {
  contact: Contact;
  myAvatar?: string;
  myName: string;
  statusTime: string;
  battery: string;
  speed: string;
  onBack: () => void;
  onEditContact: () => void;
  onEditMessage: (id: string) => void;
  editMode: boolean;
  onSendQuick: (emoji: string) => void;
  onSendSticker: (stickerId: string) => void;
  scrollSignal: number;
  dark?: boolean;
  onToggleDark?: () => void;
  onToggleEditMode?: () => void;
  onAddMessage?: () => void;
}) {
  const chatRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [showStickers, setShowStickers] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = chatRef.current;
    if (el) el.scrollTop = el.scrollHeight;
    setMenuOpen(false);
  }, [contact.id]);

  useEffect(() => {
    const el = chatRef.current;
    if (el && scrollSignal > 0) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [scrollSignal]);

  const handlePlay = (id: string) => setPlayingId((p) => (p === id ? null : id));

  // group messages by date (chronological order)
  const sortedMessages = sortMessages(contact.messages);
  const groups: { date: string; items: ChatMessage[] }[] = [];
  for (const msg of sortedMessages) {
    const g = groups.find((x) => x.date === msg.date);
    if (g) g.items.push(msg);
    else groups.push({ date: msg.date, items: [msg] });
  }

  return (
    <div className="phone-screen">
      {/* status bar */}
      <div className="statusbar">
        <div className="left">
          <span>{statusTime}</span>
          <svg width="17" height="12" viewBox="0 0 24 16" fill="#111"><rect x="1" y="3" width="15" height="10" rx="2" /><path d="M16 8 L23 3 V13 Z" /></svg>
        </div>
        <div className="right">
          <div className="speed"><span>{speed}</span><span>KB/s</span></div>
          <svg width="16" height="12" viewBox="0 0 18 12" fill="#333"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" opacity=".35" /></svg>
          <svg width="16" height="12" viewBox="0 0 18 12" fill="#333"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" /><rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0.5" width="3" height="11.5" rx="1" opacity=".35" /></svg>
          <svg width="17" height="12" viewBox="0 0 24 18" fill="none" stroke="#333" strokeWidth="2.4" strokeLinecap="round"><path d="M2 6.5a15 15 0 0 1 20 0" /><path d="M5.5 10.5a10 10 0 0 1 13 0" /><circle cx="12" cy="15" r="1.6" fill="#333" stroke="none" /></svg>
          <div className="battery">{battery}</div>
        </div>
      </div>

      {/* header */}
      <div className="header">
        <button type="button" className="icon-btn" aria-label="Back" onClick={onBack}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5" /><path d="M11 5l-7 7 7 7" /></svg>
        </button>
        <button type="button" className="name-btn" onClick={editMode ? onEditContact : undefined} title={editMode ? "নাম/ছবি এডিট করুন" : contact.name}>
          <div className="name">
            <h1>{contact.name}</h1>
            <p>{contact.statusText}</p>
          </div>
        </button>
        <button type="button" className="icon-btn h-icon" aria-label="Audio call">
          <svg width="27" height="27" viewBox="0 0 24 24" fill="#00a2ff"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" /></svg>
        </button>
        <button type="button" className="icon-btn h-icon" aria-label="Video call">
          <svg width="31" height="31" viewBox="0 0 24 24" fill="#00a2ff"><path d="M15 10.5l6-3.5v10l-6-3.5v-3zM3 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" /></svg>
        </button>
        {onToggleDark && (
          <button type="button" className="icon-btn" aria-label="ডার্ক মোড" onClick={onToggleDark} title={dark ? "লাইট মোড" : "ডার্ক মোড"}>
            <span style={{ fontSize: 20 }}>{dark ? "☀️" : "🌙"}</span>
          </button>
        )}
        <button type="button" className="icon-btn" aria-label="More options" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((v) => !v)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#111"><circle cx="12" cy="5" r="2" /><circle cx="12" cy="12" r="2" /><circle cx="12" cy="19" r="2" /></svg>
        </button>
        {menuOpen && (
          <>
            <div className="menu-backdrop" onClick={() => setMenuOpen(false)} />
            <div className="more-menu" role="menu">
              <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); onToggleEditMode?.(); }}>
                {editMode ? "✏️ এডিট মোড বন্ধ করুন" : "✏️ এডিট মোড চালু করুন"}
              </button>
              {editMode && onAddMessage && (
                <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); onAddMessage(); }}>
                  ➕ মেসেজ যোগ করুন
                </button>
              )}
              {editMode && (
                <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); onEditContact(); }}>
                  👤 নাম/ছবি এডিট করুন
                </button>
              )}
              <button type="button" role="menuitem" onClick={() => { setMenuOpen(false); onToggleDark?.(); }}>
                {dark ? "☀️ লাইট মোড" : "🌙 ডার্ক মোড"}
              </button>
            </div>
          </>
        )}
      </div>

      {/* chat */}
      <div className="chat" ref={chatRef}>
        {groups.map((g) => (
          <div key={g.date} className="contents">
            <div className="date-pill">{fmtDatePill(g.date)}</div>
            {g.items.map((msg) => (
              <Bubble
                key={msg.id}
                m={msg}
                contact={contact}
                myAvatar={myAvatar}
                myName={myName}
                onEdit={onEditMessage}
                editing={editMode}
                playing={playingId === msg.id}
                onPlay={handlePlay}
              />
            ))}
          </div>
        ))}
        {contact.messages.length === 0 && (
          <div className="empty-chat">এই চ্যাটে এখনো কোনো মেসেজ নেই।{editMode && (<><br />✏️ এডিট মোডে গিয়ে মেসেজ যোগ করুন।</>)}</div>
        )}
      </div>

      <button
        type="button"
        className="scroll-down"
        aria-label="Scroll to bottom"
        onClick={() => chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" })}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 9l7 7 7-7" /></svg>
      </button>

      {/* quick emoji */}
      <div className="quick">
        {QUICK.map((e) => (
          <button key={e} type="button" className="q" onClick={() => onSendQuick(e)}>{e}</button>
        ))}
      </div>

      {showStickers && (
        <div className="sticker-panel">
          <div className="sticker-panel-head">
            <strong>🎨 স্টিকার পাঠান</strong>
            <button type="button" className="sheet-x" onClick={() => setShowStickers(false)} aria-label="বন্ধ">✕</button>
          </div>
          {STICKER_PACKS.map((pack) => (
            <div key={pack.name} className="sticker-pack">
              <div className="sticker-pack-name">{pack.name}</div>
              <div className="sticker-grid">
                {pack.items.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="sticker-pick"
                    style={{ background: s.bg }}
                    onClick={() => { onSendSticker(s.id); setShowStickers(false); }}
                    title={s.label}
                  >
                    <span>{s.emoji}</span>
                    <small>{s.label}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
          <p className="hint">স্টিকারে ক্লিক করলেই ডান পাশে (আপনার পাঠানো) হিসেবে চ্যাটে যুক্ত হবে।{editMode ? " ছবি পাঠাতে ➕ মেসেজ যোগ → 📷 ছবি ব্যবহার করুন।" : ""}</p>
        </div>
      )}

      {/* input */}
      <div className="input-row">
        <div className="input-box">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#222" strokeWidth="1.7"><circle cx="12" cy="12" r="9" /><circle cx="8.5" cy="10" r="1.1" fill="#222" stroke="none" /><circle cx="15.5" cy="10" r="1.1" fill="#222" stroke="none" /><path d="M8 15.5c1.2 1.4 2.5 2 4 2s2.8-.6 4-2" strokeLinecap="round" /></svg>
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message"
            aria-label="Message"
          />
          <button type="button" className="mini-icon-btn" aria-label="স্টিকার পাঠান" onClick={() => setShowStickers((v) => !v)}>🎨</button>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7"><rect x="3" y="5" width="18" height="15" rx="3" /><circle cx="9" cy="10" r="1.6" fill="currentColor" stroke="none" /><path d="M3 17l5-4 4 3.5L16 13l5 4" strokeLinejoin="round" /></svg>
          <button type="button" className="plus-btn" aria-label={editMode ? "মেসেজ যোগ করুন" : "More options"} onClick={editMode ? onAddMessage : undefined}>+</button>
        </div>
        <button type="button" className="mic-btn" aria-label="Voice message">
          <svg width="27" height="27" viewBox="0 0 24 24" fill="#fff"><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0h-2a4.5 4.5 0 0 1-9 0h-2zM11 17.5h2V21h-2z" /></svg>
        </button>
      </div>

      {/* android nav */}
      <div className="navbar">
        <div className="nav-sq" />
        <div className="nav-circ" />
        <div className="nav-tri" />
      </div>
    </div>
  );
}
