import { useEffect, useRef, useState } from "react";
import type { CallType, ChatMessage, Contact, MsgKind } from "./types";
import { nowTime, todayISO, uid } from "./types";

const EMOJIS = ["😊", "😂", "❤️", "🙏", "😭", "😆", "🌹", "🎁", "💋", "💕", "👍", "🔥"];

export function fileToDataURL(file: File, cb: (url: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 300;
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) { cb(String(reader.result)); return; }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      cb(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = () => cb(String(reader.result));
    img.src = String(reader.result);
  };
  reader.readAsDataURL(file);
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="fld">
      <span>{label}</span>
      {children}
    </label>
  );
}

/* ---------------- Message editor ---------------- */
export function MessageEditor({
  msg, onSave, onDelete, onClose,
}: {
  msg: ChatMessage;
  onSave: (m: ChatMessage) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<ChatMessage>({ ...msg });

  const set = (patch: Partial<ChatMessage>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h3>✏️ মেসেজ এডিট</h3>
          <button type="button" className="sheet-x" onClick={onClose} aria-label="বন্ধ করুন">✕</button>
        </div>

        <div className="seg">
          {(["in", "out"] as const).map((d) => (
            <button
              key={d}
              type="button"
              className={draft.dir === d ? "seg-on" : ""}
              onClick={() => set({ dir: d })}
            >
              {d === "in" ? "⬅️ আসছে (বামে)" : "আমি পাঠিয়েছি (ডানে) ➡️"}
            </button>
          ))}
        </div>

        <div className="grid2">
          <Field label="তারিখ">
            <input type="date" value={draft.date} onChange={(e) => set({ date: e.target.value })} />
          </Field>
          <Field label="সময় (যেমন 10:10 PM)">
            <input type="text" value={draft.time} onChange={(e) => set({ time: e.target.value })} placeholder="10:10 PM" />
          </Field>
        </div>

        {draft.kind === "text" && (
          <Field label="মেসেজের লেখা">
            <textarea rows={3} value={draft.text || ""} onChange={(e) => set({ text: e.target.value })} placeholder="আপনার মেসেজ লিখুন…" />
          </Field>
        )}

        {draft.kind === "emoji" && (
          <>
            <Field label="বড় ইমোজি">
              <input type="text" value={draft.text || ""} onChange={(e) => set({ text: e.target.value })} placeholder="🙏" />
            </Field>
            <div className="emoji-pick">
              {EMOJIS.map((e) => (
                <button key={e} type="button" onClick={() => set({ text: e })}>{e}</button>
              ))}
            </div>
          </>
        )}

        {draft.kind === "voice" && (
          <div className="grid2">
            <Field label="দৈর্ঘ্য (সেকেন্ড)">
              <input type="number" min={0} value={draft.duration ?? 0} onChange={(e) => set({ duration: Number(e.target.value) })} />
            </Field>
            <Field label="ওয়েভফর্ম স্টাইল (1-99)">
              <input type="number" min={1} max={99} value={draft.seed ?? 3} onChange={(e) => set({ seed: Number(e.target.value) })} />
            </Field>
          </div>
        )}

        {draft.kind === "call" && (
          <>
            <Field label="কলের ধরন">
              <select value={draft.callType || "audio"} onChange={(e) => set({ callType: e.target.value as CallType })}>
                <option value="missed">Missed (লাল) — মিসড কল</option>
                <option value="canceled">Canceled — বাতিল</option>
                <option value="audio">Audio call — অডিও কল</option>
                <option value="video">Video call — ভিডিও কল</option>
                <option value="incoming">Incoming — আসছে</option>
                <option value="outgoing">Outgoing — পাঠিয়েছি</option>
              </select>
            </Field>
            <Field label="নিচের লেখা (duration / Tap to…)">
              <input type="text" value={draft.callDuration || ""} onChange={(e) => set({ callDuration: e.target.value })} placeholder="4 min 48 sec" />
            </Field>
          </>
        )}

        {draft.dir === "out" && (
          <label className="check-row">
            <input type="checkbox" checked={!!draft.read} onChange={(e) => set({ read: e.target.checked })} />
            <span>✓ Read টিক (নীল বৃত্ত) দেখান</span>
          </label>
        )}

        <div className="sheet-actions">
          <button type="button" className="btn-danger" onClick={() => onDelete(draft.id)}>🗑 মুছে ফেলুন</button>
          <button type="button" className="btn-primary" onClick={() => onSave(draft)}>💾 সেভ করুন</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Add message ---------------- */
export function AddMessageSheet({ onAdd, onClose }: { onAdd: (m: ChatMessage) => void; onClose: () => void }) {
  const [kind, setKind] = useState<MsgKind>("text");
  const [dir, setDir] = useState<"in" | "out">("in");
  const [date, setDate] = useState(todayISO());
  const [time, setTime] = useState(nowTime());
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState("🙏");
  const [duration, setDuration] = useState(5);
  const [callType, setCallType] = useState<CallType>("missed");
  const [callDuration, setCallDuration] = useState("Tap to call back");
  const [read, setRead] = useState(true);

  const submit = () => {
    const base: ChatMessage = { id: uid(), kind, dir, date, time, read: dir === "out" ? read : false };
    if (kind === "text") base.text = text || "…";
    if (kind === "emoji") base.text = emoji;
    if (kind === "voice") { base.duration = duration; base.seed = Math.floor(Math.random() * 60) + 2; }
    if (kind === "call") { base.callType = callType; base.callDuration = callDuration; }
    onAdd(base);
  };

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h3>➕ নতুন মেসেজ যোগ</h3>
          <button type="button" className="sheet-x" onClick={onClose} aria-label="বন্ধ করুন">✕</button>
        </div>

        <div className="kind-grid">
          {([["text", "💬 টেক্সট"], ["voice", "🎤 ভয়েস"], ["call", "📞 কল"], ["emoji", "😊 বড় ইমোজি"]] as [MsgKind, string][]).map(([k, label]) => (
            <button key={k} type="button" className={kind === k ? "kind-on" : ""} onClick={() => setKind(k)}>{label}</button>
          ))}
        </div>

        <div className="seg">
          <button type="button" className={dir === "in" ? "seg-on" : ""} onClick={() => setDir("in")}>⬅️ আসছে</button>
          <button type="button" className={dir === "out" ? "seg-on" : ""} onClick={() => setDir("out")}>আমি পাঠিয়েছি ➡️</button>
        </div>

        <div className="grid2">
          <Field label="তারিখ">
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </Field>
          <Field label="সময়">
            <input type="text" value={time} onChange={(e) => setTime(e.target.value)} placeholder="10:10 PM" />
          </Field>
        </div>

        {kind === "text" && (
          <Field label="মেসেজের লেখা">
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="আপনার মেসেজ লিখুন…" />
          </Field>
        )}
        {kind === "emoji" && (
          <>
            <Field label="বড় ইমোজি">
              <input type="text" value={emoji} onChange={(e) => setEmoji(e.target.value)} />
            </Field>
            <div className="emoji-pick">
              {EMOJIS.map((e) => (
                <button key={e} type="button" onClick={() => setEmoji(e)}>{e}</button>
              ))}
            </div>
          </>
        )}
        {kind === "voice" && (
          <Field label="দৈর্ঘ্য (সেকেন্ড)">
            <input type="number" min={0} value={duration} onChange={(e) => setDuration(Number(e.target.value))} />
          </Field>
        )}
        {kind === "call" && (
          <>
            <Field label="কলের ধরন">
              <select value={callType} onChange={(e) => { setCallType(e.target.value as CallType); setCallDuration(e.target.value === "missed" ? "Tap to call back" : e.target.value === "canceled" ? "Tap to call again" : "1 min 30 sec"); }}>
                <option value="missed">Missed (লাল)</option>
                <option value="canceled">Canceled</option>
                <option value="audio">Audio call</option>
                <option value="video">Video call</option>
                <option value="incoming">Incoming</option>
                <option value="outgoing">Outgoing</option>
              </select>
            </Field>
            <Field label="নিচের লেখা">
              <input type="text" value={callDuration} onChange={(e) => setCallDuration(e.target.value)} />
            </Field>
          </>
        )}

        {dir === "out" && (
          <label className="check-row">
            <input type="checkbox" checked={read} onChange={(e) => setRead(e.target.checked)} />
            <span>✓ Read টিক দেখান</span>
          </label>
        )}

        <div className="sheet-actions">
          <button type="button" className="btn-primary wide" onClick={submit}>➕ যোগ করুন</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Contact editor ---------------- */
export function ContactEditor({
  contact, onSave, onDelete, onClose,
}: {
  contact: Contact;
  onSave: (c: Contact) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const [draft, setDraft] = useState<Contact>({ ...contact });
  const fileRef = useRef<HTMLInputElement>(null);
  const set = (patch: Partial<Contact>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-head">
          <h3>👤 কন্ট্যাক্ট এডিট</h3>
          <button type="button" className="sheet-x" onClick={onClose} aria-label="বন্ধ করুন">✕</button>
        </div>

        <div className="avatar-edit">
          {draft.avatar ? (
            <img src={draft.avatar} alt="" />
          ) : (
            <div className="avatar-ph">👤</div>
          )}
          <div className="avatar-btns">
            <button type="button" className="btn-soft" onClick={() => fileRef.current?.click()}>📷 ছবি বসান</button>
            {draft.avatar && (
              <button type="button" className="btn-soft" onClick={() => set({ avatar: undefined })}>ছবি সরান</button>
            )}
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) fileToDataURL(f, (url) => set({ avatar: url }));
              e.target.value = "";
            }}
          />
        </div>

        <Field label="নাম">
          <input type="text" value={draft.name} onChange={(e) => set({ name: e.target.value })} placeholder="যেমন: রহিমের মা" />
        </Field>
        <Field label="সম্পর্ক (ঐচ্ছিক)">
          <input type="text" value={draft.relation || ""} onChange={(e) => set({ relation: e.target.value })} placeholder="যেমন: ছেলের মা / বউ / জামাই" />
        </Field>
        <Field label="হেডারে দেখাবে (status)">
          <input type="text" value={draft.statusText} onChange={(e) => set({ statusText: e.target.value })} placeholder="Last seen 7:11 PM" />
        </Field>

        <label className="check-row">
          <input type="checkbox" checked={!!draft.verified} onChange={(e) => set({ verified: e.target.checked })} />
          <span>✓ Verified টিক দেখান</span>
        </label>

        <div className="sheet-actions">
          <button type="button" className="btn-danger" onClick={() => onDelete(draft.id)}>🗑 কন্ট্যাক্ট মুছুন</button>
          <button type="button" className="btn-primary" onClick={() => onSave(draft)}>💾 সেভ করুন</button>
        </div>
      </div>
    </div>
  );
}
