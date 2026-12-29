import { useMemo, useRef, useState } from "react";
import type { Contact } from "./types";
import { callDateLabel, collectCalls, fmtDatePill, lastMessagePreview, todayISO } from "./types";
import type { CallRow } from "./types";
import { ContactAvatar, MyAvatar } from "./bits";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

type HomeTab = "chats" | "calls" | "people";
type CallFilter = "all" | "missed";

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
      <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3-.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
    </svg>
  );
}

function PinGlyph({ pinned }: { pinned?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill={pinned ? "#00a2ff" : "none"} stroke={pinned ? "#00a2ff" : "#9aa3ad"} strokeWidth="1.8" aria-hidden>
      <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" strokeLinejoin="round" />
    </svg>
  );
}

export default function ContactList({
  contacts, myName, myAvatar,
  onOpen, onAdd, onOpenSettings, editMode, onInstall, canInstall, onToast, onScanQR, onStartCall, onTogglePin,
}: {
  contacts: Contact[];
  myName: string;
  myAvatar?: string;
  onOpen: (id: string) => void;
  onAdd: () => void;
  onOpenSettings: () => void;
  editMode?: boolean;
  onInstall?: () => void;
  canInstall?: boolean;
  onToast?: (msg: string) => void;
  onScanQR?: () => void;
  onStartCall?: (id: string, kind: "audio" | "video") => void;
  onTogglePin?: (id: string) => void;
}) {
  const [q, setQ] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [tab, setTab] = useState<HomeTab>("chats");
  const [callFilter, setCallFilter] = useState<CallFilter>("all");
  const [plusOpen, setPlusOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  // Pinned chats float to the top (stable within each group); the
  // order of the saved contacts array is never changed.
  const sortedContacts = useMemo(() => {
    const pinned = contacts.filter((c) => c.pinned);
    const rest = contacts.filter((c) => !c.pinned);
    return [...pinned, ...rest];
  }, [contacts]);

  const filtered = useMemo(
    () => sortedContacts.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase())),
    [sortedContacts, q]
  );

  const calls = useMemo(() => collectCalls(contacts), [contacts]);
  const shownCalls = useMemo(
    () => (callFilter === "missed" ? calls.filter((r) => r.callType === "missed") : calls),
    [calls, callFilter]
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
    else setPlusOpen((v) => !v);
  };

  const plusAction = (label: string) => {
    setPlusOpen(false);
    if (label === "New Contacts") onAdd();
    else if (label === "New Group") onToast?.("👥 New Group — এই ডেমোতে গ্রুপ নেই");
    else if (label === "Scan QR code") onScanQR?.();
    else onToast?.("••• More — এই ডেমোতে অতিরিক্ত মেনু নেই");
  };

  return (
    <div className="list-screen imo-home">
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

        <button
          type="button"
          className={`imo-tab${tab === "chats" ? " active" : ""}`}
          aria-label="Chats"
          aria-pressed={tab === "chats"}
          onClick={() => setTab("chats")}
        >
          <svg width="34" height="34" viewBox="0 0 24 24" fill={tab === "chats" ? "#00a2ff" : "#c9ced6"} aria-hidden>
            <path d="M4 3h16a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
            <path d="M7 8h10M7 12h6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>

        <button
          type="button"
          className={`imo-tab${tab === "calls" ? " active" : ""}`}
          aria-label="Calls"
          aria-pressed={tab === "calls"}
          onClick={() => setTab("calls")}
        >
          <svg width="30" height="30" viewBox="0 0 24 24" fill={tab === "calls" ? "#00a2ff" : "#c9ced6"} aria-hidden>
            <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1-.4 2.3-.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
          </svg>
        </button>

        <button
          type="button"
          className={`imo-tab${tab === "people" ? " active" : ""}`}
          aria-label="People"
          aria-pressed={tab === "people"}
          onClick={() => setTab("people")}
        >
          <span className="imo-tab-badge">1</span>
          <svg width="30" height="30" viewBox="0 0 24 24" fill={tab === "people" ? "#00a2ff" : "#c9ced6"} aria-hidden>
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5v.5H4z" />
          </svg>
        </button>
      </div>

      {/* Story row */}
      {tab === "chats" && (
      <div className="story-row">
        <button
          type="button"
          className="story-item"
          onClick={() => onToast?.("📷 Story — এই ডেমোতে স্টোরি আপলোড নেই")}
          title="Story যোগ করুন"
        >
          <span className="story-av story-own">
            <MyAvatar src={myAvatar} name={myName} />
            <span className="story-plus">+</span>
          </span>
          <span className="story-name">+ Story</span>
        </button>
        {contacts.map((c) => {
          const n = unreadCount(c);
          return (
            <button key={c.id} type="button" className="story-item" onClick={() => onOpen(c.id)} title={c.name}>
              <span className="story-av">
                <ContactAvatar src={c.avatar} name={c.name} />
                {n > 0 && <span className="story-badge">{n}</span>}
              </span>
              <span className="story-name">{c.name}</span>
            </button>
          );
        })}
      </div>
      )}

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
      {tab === "chats" && (
      <div className="contact-list imo-list">
        {filtered.map((c) => {
          const pinButton = onTogglePin ? (
            <button
              type="button"
              className={`pin-toggle${c.pinned ? " on" : ""}`}
              aria-label={c.pinned ? `${c.name} পিন সরান` : `${c.name} পিন করুন`}
              aria-pressed={!!c.pinned}
              title={c.pinned ? "Pinned — সরাতে চাপুন" : "Pin — উপরে রাখতে চাপুন"}
              onClick={(e) => { e.stopPropagation(); onTogglePin(c.id); }}
            >
              <PinGlyph pinned={c.pinned} />
            </button>
          ) : null;
          return (
          <div
            key={c.id}
            className="c-row2"
            role="button"
            tabIndex={0}
            onClick={() => onOpen(c.id)}
            onKeyDown={(e) => { if (e.key === "Enter") onOpen(c.id); }}
          >
            <ContactAvatar src={c.avatar} name={c.name} />
            <div className="c-info">
              <div className="c-top">
                <strong>{c.name}</strong>
                {c.relation && (
                  <span className="pin-ic" title={c.relation} aria-label={c.relation}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                      <path d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.3 5.9 20.6l1.4-6.8L2.2 9.1l6.9-.8L12 2z" />
                    </svg>
                  </span>
                )}
                {c.previewKind === "tap" && <span className="dotted-ring" aria-hidden />}
                {c.pinned && (
                  <span className="pin-corner" title="Pinned" aria-label="Pinned">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#8a8f98" aria-hidden>
                      <path d="M16 3a1 1 0 0 1 1.7-.7l4 4A1 1 0 0 1 21 8l-6.1 6.1 1 4.4a1 1 0 0 1-1.5 1L9 14.1 3.6 19.5a1 1 0 0 1-1.4-1.4L7.6 12.6 2.2 7.2A1 1 0 0 1 3.6 5.8l4.4 1L14.1 1z" transform="rotate(45 12 12) scale(0.9) translate(1.3 1.3)" />
                    </svg>
                  </span>
                )}
                <span className="c-time">{listTimeLabel(c)}</span>
              </div>
              <div className="c-prev-row">
                <div className={`c-prev${c.messages[c.messages.length - 1]?.callType === "missed" || c.messages[c.messages.length - 1]?.callType === "blocked" ? " missed-prev" : ""}`}>
                  {(c.messages[c.messages.length - 1]?.callType === "missed" || c.messages[c.messages.length - 1]?.callType === "blocked") && (
                    <svg className="prev-call-ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#f64f44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                      <line x1="23" y1="1" x2="17" y2="7" />
                      <line x1="17" y1="1" x2="23" y2="7" />
                    </svg>
                  )}
                  <span>{lastMessagePreview(c)}</span>
                </div>
                {!!c.unread && c.unread > 0 && <span className="unread-badge">{c.unread}</span>}
              </div>
            </div>
            {pinButton}
            <button
              type="button"
              className="phone-shortcut"
              aria-label={`${c.name}-কে কল করুন`}
              title="কল করুন"
              onClick={(e) => { e.stopPropagation(); onStartCall ? onStartCall(c.id, "audio") : onOpen(c.id); }}
            >
              <PhoneGlyph />
            </button>
          </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="empty-chat">
            কোনো কন্ট্যাক্ট মিলছে না।
            {editMode && (<><br />নিচের ➕ বাটনে নতুন জন যোগ করুন।</>)}
          </div>
        )}
      </div>
      )}

      {/* bottom bar: + (left) and search (right), like real Imo */}
      {tab === "calls" && (
        <>
          <div className="call-filter">
            <button
              type="button"
              className={`call-filter-btn${callFilter === "all" ? " on" : ""}`}
              aria-pressed={callFilter === "all"}
              onClick={() => setCallFilter("all")}
            >
              All
            </button>
            <button
              type="button"
              className={`call-filter-btn${callFilter === "missed" ? " on" : ""}`}
              aria-pressed={callFilter === "missed"}
              onClick={() => setCallFilter("missed")}
            >
              Missed
            </button>
            <span className="call-filter-spacer" />
            <button
              type="button"
              className="call-filter-ic"
              aria-label="খুঁজুন"
              title="খুঁজুন"
              onClick={toggleSearch}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5L21 21" />
              </svg>
            </button>
          </div>
          <div className="contact-list imo-list">
            {shownCalls.map((r: CallRow) => {
              const missed = r.callType === "missed" || r.callType === "blocked";
              const video = r.callType === "video";
              return (
                <div
                  key={r.key}
                  className="c-row2 call-row"
                  role="button"
                  tabIndex={0}
                  onClick={() => onOpen(r.contactId)}
                  onKeyDown={(e) => { if (e.key === "Enter") onOpen(r.contactId); }}
                >
                  <ContactAvatar src={r.avatar} name={r.name} />
                  <div className="c-info">
                    <div className={`call-name${missed ? " missed" : ""}`}>
                      {r.name}{r.count > 1 ? `(${r.count})` : ""}
                    </div>
                    <div className="call-sub">
                      <span className={`call-arrow${missed ? " in" : " out"}`}>{missed ? "↙" : "↗"}</span>
                      {r.callType === "blocked" ? `Blocked from calling · ${callDateLabel(r.date, r.time)}` : callDateLabel(r.date, r.time)}
                    </div>
                  </div>
                  <span className="call-side-ic" aria-hidden>
                    {video ? (
                      <svg width="30" height="30" viewBox="0 0 24 24" fill="#00a2ff">
                        <path d="M15 10.5l6-3.5v10l-6-3.5v-3zM3 7h11a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1z" />
                      </svg>
                    ) : (
                      <PhoneGlyph size={26} />
                    )}
                  </span>
                </div>
              );
            })}
            {shownCalls.length === 0 && (
              <div className="empty-chat">
                {callFilter === "missed" ? "কোনো মিসড কল নেই।" : "এখনো কোনো কলের রেকর্ড নেই।"}
                {editMode && (<><br />এডিট মোডে চ্যাটে কল মেসেজ যোগ করলেই এখানে দেখাবে।</>)}
              </div>
            )}
          </div>
        </>
      )}

      {tab === "people" && (
        <>
          <div className="people-actions">
            <button type="button" className="people-action" onClick={onAdd}>
              <span className="people-action-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                  <circle cx="10" cy="8" r="3.6" />
                  <path d="M3.5 20c0-3.4 2.9-5.4 6.5-5.4 1.2 0 2.3.2 3.3.7" />
                  <path d="M18.5 14v6M15.5 17h6" stroke="#00a2ff" strokeWidth="2.2" strokeLinecap="round" />
                </svg>
              </span>
              <span>New Contacts</span>
            </button>
            <button type="button" className="people-action" onClick={() => onToast?.("👥 New Group — এই ডেমোতে গ্রুপ নেই")}>
              <span className="people-action-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                  <circle cx="9" cy="8.5" r="3.2" />
                  <path d="M2.8 19.5c.8-3.2 3.1-5 6.2-5s5.4 1.8 6.2 5H2.8z" />
                  <circle cx="17" cy="9.5" r="2.6" />
                  <path d="M16.4 14.7c2.4.3 4.1 1.9 4.8 4.8h-4.4" />
                </svg>
              </span>
              <span>New Group</span>
            </button>
            <button type="button" className="people-action" onClick={() => setTab("calls")}>
              <span className="people-action-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1-.4 2.3-.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z" />
                </svg>
              </span>
              <span>Call History</span>
            </button>
            <button type="button" className="people-action" onClick={() => onToast?.("📢 Channels — এই ডেমোতে চ্যানেল নেই")}>
              <span className="people-action-ic">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                  <path d="M3 11l14-6v14L3 13v-2z" />
                  <path d="M7 13.5V18a2 2 0 0 0 4 0v-3.2" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </span>
              <span>Channels</span>
            </button>
          </div>
          <div className="people-sort-head">Sort by status</div>
          <div className="contact-list imo-list">
            {filtered.map((c) => {
              const pinButton = onTogglePin ? (
                <button
                  type="button"
                  className={`pin-toggle${c.pinned ? " on" : ""}`}
                  aria-label={c.pinned ? `${c.name} পিন সরান` : `${c.name} পিন করুন`}
                  aria-pressed={!!c.pinned}
                  title={c.pinned ? "Pinned — সরাতে চাপুন" : "Pin — উপরে রাখতে চাপুন"}
                  onClick={(e) => { e.stopPropagation(); onTogglePin(c.id); }}
                >
                  <PinGlyph pinned={c.pinned} />
                </button>
              ) : null;
              return (
              <div
                key={c.id}
                className="c-row2"
                role="button"
                tabIndex={0}
                onClick={() => onOpen(c.id)}
                onKeyDown={(e) => { if (e.key === "Enter") onOpen(c.id); }}
              >
                <ContactAvatar src={c.avatar} name={c.name} />
                <div className="c-info">
                  <div className="c-top">
                    <strong>{c.name}</strong>
                    {c.pinned && (
                      <span className="pin-corner" title="Pinned" aria-label="Pinned">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="#8a8f98" aria-hidden>
                          <path d="M16 3a1 1 0 0 1 1.7-.7l4 4A1 1 0 0 1 21 8l-6.1 6.1 1 4.4a1 1 0 0 1-1.5 1L9 14.1 3.6 19.5a1 1 0 0 1-1.4-1.4L7.6 12.6 2.2 7.2A1 1 0 0 1 3.6 5.8l4.4 1L14.1 1z" transform="rotate(45 12 12) scale(0.9) translate(1.3 1.3)" />
                        </svg>
                      </span>
                    )}
                  </div>
                  <div className="c-prev">{c.lastSeen || c.statusText}</div>
                </div>
                {pinButton}
                <button
                  type="button"
                  className="phone-shortcut"
                  aria-label={`${c.name}-কে কল করুন`}
                  title="কল করুন"
                  onClick={(e) => { e.stopPropagation(); onStartCall ? onStartCall(c.id, "audio") : onOpen(c.id); }}
                >
                  <PhoneGlyph />
                </button>
              </div>
              );
            })}
            {filtered.length === 0 && (
              <div className="empty-chat">
                কোনো কন্ট্যাক্ট মিলছে না।
                {editMode && (<><br />নিচের ➕ বাটনে নতুন জন যোগ করুন।</>)}
              </div>
            )}
          </div>
        </>
      )}

      {/* bottom bar: + (left) and search (right), like real Imo */}
      <div className="imo-bottombar">
        {plusOpen && !editMode && (
          <>
            <div className="menu-backdrop" onClick={() => setPlusOpen(false)} />
            <div className="plus-menu" role="menu">
              {[
                ["New Group", "👥"],
                ["New Contacts", "👤"],
                ["Scan QR code", "📷"],
                ["More", "•••"],
              ].map(([label, ic]) => (
                <button
                  key={label}
                  type="button"
                  role="menuitem"
                  className="plus-menu-item"
                  onClick={() => plusAction(label)}
                >
                  <span className="plus-menu-ic" aria-hidden>{ic}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </>
        )}
        <button
          type="button"
          className="imo-plus"
          onClick={onPlus}
          aria-label={editMode ? "নতুন কন্ট্যাক্ট যোগ করুন" : "আরও অপশন"}
          aria-haspopup={!editMode ? "menu" : undefined}
          aria-expanded={!editMode ? plusOpen : undefined}
          title={editMode ? "নতুন কন্ট্যাক্ট যোগ করুন" : "New Group / New Contacts / Scan QR code / More"}
        >
          +
        </button>
        {canInstall && onInstall && (
          <button type="button" className="install-btn" onClick={onInstall} title="ফোনে অ্যাপ হিসেবে ডাউনলোড করুন">
            📱 অ্যাপ ডাউনলোড করুন
          </button>
        )}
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
