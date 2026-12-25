import { useMemo, useState } from "react";
import type { Contact } from "./types";
import { lastMessagePreview } from "./types";
import { ContactAvatar } from "./bits";

export default function ContactList({
  contacts, myName, onOpen, onAdd, onEditMyProfile, onOpenSettings, dark, onToggleDark, editMode,
}: {
  contacts: Contact[];
  myName: string;
  onOpen: (id: string) => void;
  onAdd: () => void;
  onEditMyProfile: () => void;
  onOpenSettings: () => void;
  dark?: boolean;
  onToggleDark?: () => void;
  editMode?: boolean;
}) {
  const [q, setQ] = useState("");
  const filtered = useMemo(
    () => contacts.filter((c) => c.name.toLowerCase().includes(q.trim().toLowerCase())),
    [contacts, q]
  );

  return (
    <div className="list-screen">
      <div className="list-head">
        <div>
          <h1>💬 Imo Chat Studio</h1>
          <p>{contacts.length} জন কন্ট্যাক্ট · নামে ক্লিক করলেই চ্যাট</p>
        </div>
        <div className="head-btns">
          {onToggleDark && (
            <button type="button" className="icon-btn" onClick={onToggleDark} aria-label="ডার্ক মোড" title={dark ? "লাইট মোড" : "ডার্ক মোড"}>
              <span style={{ fontSize: 20 }}>{dark ? "☀️" : "🌙"}</span>
            </button>
          )}
          <button type="button" className="icon-btn" onClick={onOpenSettings} aria-label="সেটিংস">⚙️</button>
        </div>
      </div>

      <div className="search-box">
        <span>🔍</span>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="নাম খুঁজুন…" />
      </div>

      <div className="my-row" onClick={onEditMyProfile} title="আমার নাম ও ছবি বদলান">
        <div className="my-chip">আমি</div>
        <div className="my-info">
          <strong>{myName}</strong>
          <span>আপনার নাম ও ছবি বদলাতে এখানে ক্লিক করুন</span>
        </div>
        <span className="chev">›</span>
      </div>

      <div className="contact-list">
        {filtered.map((c) => {
          const last = c.messages[c.messages.length - 1];
          return (
            <button key={c.id} type="button" className="contact-row" onClick={() => onOpen(c.id)}>
              <ContactAvatar src={c.avatar} name={c.name} verified={c.verified} />
              <div className="c-info">
                <div className="c-top">
                  <strong>{c.name}</strong>
                  {c.relation && <span className="rel">{c.relation}</span>}
                  {last && <span className="c-time">{last.time}</span>}
                </div>
                <div className="c-prev">{lastMessagePreview(c)}</div>
              </div>
              <span className="chev">›</span>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <div className="empty-chat">কোনো কন্ট্যাক্ট মিলছে না।{editMode && (<><br />➕ বাটনে নতুন জন যোগ করুন।</>)}</div>
        )}
      </div>

      {editMode && (
        <button type="button" className="fab" onClick={onAdd} aria-label="নতুন কন্ট্যাক্ট যোগ">＋</button>
      )}
    </div>
  );
}
