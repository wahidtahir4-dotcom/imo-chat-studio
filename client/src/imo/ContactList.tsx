import { useMemo, useRef, useState } from "react";
import type { Contact } from "./types";
import { fmtDatePill, lastMessagePreview, todayISO } from "./types";
import { ContactAvatar, MyAvatar } from "./bits";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function listTimeLabel(c: Contact): string {
  const last = c.messages[c.messages.length - 1];
  if (!last) return "";
  const today = todayISO();
  if (last.date === today) return last.time;
  const d = new Date(last.date + "T00:00:00");
  const t = new Date(today + "T00:00:00");
  const diffDays = Math.round((t.getTime() - d.getTime()) / 86400000);
  if (diffDays === 1) return "Yesterday";
  if (diffDays >= 2 && diffDays <= 6) return WEEKDAYS[d.getDay()];
  return fmtDatePill(last.date);
}

function unreadCount(c: Contact): number {
  let h = 0;
  for (let i = 0; i < c.id.length; i++) h = (h * 31 + c.id.charCodeAt(i)) >>> 0;
  return h % 5;
}

function PhoneGlyph({ size = 26, color = "#00a2ff" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden>
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

export default function ContactList({
  contacts, myName, myAvatar, statusTime, battery, speed,
  onOpen, onAdd, onOpenSettings, editMode,
}: {
  contacts: Contact[];
  myName: string;
  myAvatar?: string;
  statusTime: string;
  battery: string;
  speed: string;
  onOpen: (id: string) => void;
  onAdd: () => void;
  onOpenSettings: () => void;
  editMode?: boolean;
}) {
  const [q, setQ] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(
    () => contacts.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase())),
    [contacts, q]
  );

  const toggleSearch = () => {
    setShowSearch((v) => {
      if (!v) setTimeout(() => searchRef.current?.focus(), 50);
      else setQ("");
      return !v;
    });
  };

  const onPlus = () => {
    if (editMode) onAdd();
    else onOpenSettings();
  };

  return (
    <div className="list-screen imo-home">
      {/* fake phone status bar */}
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

      {/* Imo tab bar */}
      <div className="imo-tabs">
        <button
          type="button"
          className="imo-my-avatar"
          onClick={onOpenSettings}
          aria-label="আমার প্রোফাইল ও সেটিংস"
          title="আমার নাম, ছবি ও সেটিংস"
        >
          <MyAvatar src={myAvatar} name={myName} />
          <span className="online-dot" />
        </button>

        <div className="imo-tab active" aria-label="Chats">
          <svg width="34" height="34" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
            <path d="M4 3h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
            <path d="M7 8h10M7 12h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </div>

        <div className="imo-tab" aria-label="Calls">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#c9ced6" aria-hidden>
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
          </svg>
        </div>

        <div className="imo-tab" aria-label="People">
          <span className="imo-tab-badge">1</span>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#c9ced6" aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5v.5H4z" />
          </svg>
        </div>
      </div>

      {/* Story row */}
      <div className="story-row">
        <button type="button" className="story-item" onClick={onPlus} title="Story">
          <span className="story-cam">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#333" aria-hidden>
              <path d="M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" />
              <circle cx="12" cy="13.5" r="3.4" fill="#eee" />
            </svg>
            <span className="story-plus">+</span>
          </span>
          <span className="story-name">Story</span>
        </button>
        {contacts.map((c) => {
          const n = unreadCount(c);
          return (
            <button key={c.id} type="button" className="story-item" onClick={() => onOpen(c.id)} title={c.name}>
              <span className="story-av">
                <ContactAvatar src={c.avatar} name={c.name} verified={false} />
                {n > 0 && <span className="story-badge">{n}</span>}
              </span>
              <span className="story-name">{c.name}</span>
            </button>
          );
        })}
      </div>

      {/* search (opened from bottom search icon) */}
      {showSearch && (
        <div className="search-box imo-search">
          <span>🔍</span>
          <input
            ref={searchRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="নাম খুঁজুন…"
          />
          <button type="button" className="mini-icon-btn" onClick={toggleSearch} aria-label="বন্ধ করুন">✕</button>
        </div>
      )}

      {/* contact list */}
      <div className="contact-list imo-list">
        {filtered.map((c) => (
          <div
            key={c.id}
            className="c-row2"
            role="button"
            tabIndex={0}
            onClick={() => onOpen(c.id)}
            onKeyDown={(e) => { if (e.key === "Enter") onOpen(c.id); }}
          >
            <ContactAvatar src={c.avatar} name={c.name} verified={c.verified} />
            <div className="c-info">
              <div className="c-top">
                <strong>{c.name}</strong>
                {c.relation && <span className="rel">{c.relation}</span>}
                <span className="c-time">{listTimeLabel(c)}</span>
              </div>
              <div className="c-prev">{lastMessagePreview(c)}</div>
            </div>
            <button
              type="button"
              className="phone-shortcut"
              aria-label={`${c.name}-কে কল করুন`}
              title="কল করুন"
              onClick={(e) => { e.stopPropagation(); onOpen(c.id); }}
            >
              <PhoneGlyph />
            </button>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="empty-chat">
            কোনো কন্ট্যাক্ট মিলছে না।
            {editMode && (<><br />নিচের ➕ বাটনে নতুন জন যোগ করুন।</>)}
          </div>
        )}
      </div>

      {/* bottom bar: + (left) and search (right), like real Imo */}
      <div className="imo-bottombar">
        <button
          type="button"
          className="imo-plus"
          onClick={onPlus}
          aria-label={editMode ? "নতুন কন্ট্যাক্ট যোগ করুন" : "সেটিংস খুলুন"}
          title={editMode ? "নতুন কন্ট্যাক্ট যোগ করুন" : "সেটিংস"}
        >
          +
        </button>
        <button
          type="button"
          className="imo-search-ic"
          onClick={toggleSearch}
          aria-label="খুঁজুন"
          title="খুঁজুন"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5L21 21" />
          </svg>
        </button>
      </div>
    </div>
  );
}
