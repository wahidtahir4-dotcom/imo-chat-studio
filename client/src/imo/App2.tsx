import { useEffect, useMemo, useRef, useState } from "react";
import type { ChatMessage, Contact, StudioState } from "./types";
import { findSticker, seedState, sortMessages, todayISO, uid } from "./types";
import ChatScreen from "./ChatScreen";
import ContactList from "./ContactList";
import MePage from "./MePage";
import { AddMessageSheet, ContactEditor, MessageEditor, fileToDataURL } from "./EditorPanel";
import { ContactAvatar, MyAvatar } from "./bits";
import jsQR from "jsqr";
import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";

const KEY = "imo-chat-studio-v1";

function loadState(): StudioState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StudioState;
      if (parsed && Array.isArray(parsed.contacts)) {
        if (parsed.theme === undefined) parsed.theme = "light";
        if (parsed.editMode === undefined) parsed.editMode = false;
        // FIVE protected conversations that must never be mixed up or deleted:
        //  • "Ummeda Sailoo" — the long Dec 3–26 history (avatar av04, Photo preview)
        //  • "Ummeda" — yesterday's separate chat (2026-12-26, avatar av23)
        //  • "Samim" — talking since Dec 1, money sent Dec 20 (avatar av24)
        //  • "Wahid" — money sent Dec 22, then given a game paper (avatar av25)
        //  • "Ismail" — Saudi expatriate; daily free-game requests Nov 1–Dec 13,
        //    money sent Dec 14, VIP game paper + 100% win Dec 16 (avatar av26)
        // If an older save lost either one (deleted/reset/imported), restore
        // that exact contact from the seed. Existing messages always win,
        // and each name keeps only its own messages.
        const PROTECTED_NAMES = ["Ummeda Sailoo", "Ummeda", "Samim", "Wahid", "Ismail"];
        for (const pname of PROTECTED_NAMES) {
          const saved = parsed.contacts.find((c) => c.name === pname);
          if (saved) {
            saved.protected = true;
            if (!saved.avatar) {
              const avMap: Record<string, string> = {
                "Ummeda Sailoo": "/avatars/av04.png",
                "Ummeda": "/avatars/av23.png",
                "Samim": "/avatars/av24.png",
                "Wahid": "/avatars/av25.png",
                "Ismail": "/avatars/av26.png",
              };
              saved.avatar = avMap[pname];
            }
            if (pname === "Ummeda Sailoo" && !saved.previewKind) saved.previewKind = "photo";
            // Seed v7: Ismail now messages the Thai Madam profile and calls
            // her Sister/Madam (never "brother"). Story: VIP number never
            // below 1200 riyal → 50% discount = 600 → after many days Madam
            // waives another 200 → 400 riyal only, paid Dec 14, VIP paper
            // Dec 16, 100% win. Slots (kind|dir|date|time) are unchanged,
            // so match saved messages to the v7 seed by slot, replace the
            // old "brother" seed texts with the new Sister/Madam texts
            // (keeping saved ids), and preserve any user-added messages.
            if ((parsed.version || 0) < 7 && pname === "Ismail") {
              const seedC = seedState().contacts.find((c) => c.name === pname);
              if (seedC) {
                const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
                const seedQueues = new Map<string, ChatMessage[]>();
                for (const sm of seedC.messages) {
                  const q = seedQueues.get(slotKey(sm)) || [];
                  q.push(sm);
                  seedQueues.set(slotKey(sm), q);
                }
                const savedIdBySeedId = new Map<string, string>();
                const usedSavedIds = new Set<string>();
                for (const sm of saved.messages) {
                  const q = seedQueues.get(slotKey(sm));
                  const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
                  if (nextSeed) {
                    savedIdBySeedId.set(nextSeed.id, sm.id);
                    usedSavedIds.add(sm.id);
                  }
                }
                const merged: ChatMessage[] = seedC.messages.map((sm) => {
                  const savedId = savedIdBySeedId.get(sm.id);
                  return savedId ? { ...sm, id: savedId } : sm;
                });
                for (const sm of saved.messages) {
                  if (!usedSavedIds.has(sm.id)) merged.push(sm);
                }
                saved.messages = sortMessages(merged);
              }
            }
            // Seed v6: new protected "Ismail" conversation (Nov 1–Dec 16).
            // Older saves have no Ismail contact at all, so the missing-
            // contact branch below restores the full seed. If a partial
            // Ismail save exists, fill any missing seed slots by
            // kind|dir|date|time, preserving user-added messages.
            if ((parsed.version || 0) < 6 && pname === "Ismail") {
              const seedC = seedState().contacts.find((c) => c.name === pname);
              if (seedC) {
                const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
                const seedQueues = new Map<string, ChatMessage[]>();
                for (const sm of seedC.messages) {
                  const q = seedQueues.get(slotKey(sm)) || [];
                  q.push(sm);
                  seedQueues.set(slotKey(sm), q);
                }
                const savedIdBySeedId = new Map<string, string>();
                const usedSavedIds = new Set<string>();
                for (const sm of saved.messages) {
                  const q = seedQueues.get(slotKey(sm));
                  const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
                  if (nextSeed) {
                    savedIdBySeedId.set(nextSeed.id, sm.id);
                    usedSavedIds.add(sm.id);
                  }
                }
                const merged: ChatMessage[] = seedC.messages.map((sm) => {
                  const savedId = savedIdBySeedId.get(sm.id);
                  return savedId ? { ...sm, id: savedId } : sm;
                });
                for (const sm of saved.messages) {
                  if (!usedSavedIds.has(sm.id)) merged.push(sm);
                }
                saved.messages = sortMessages(merged);
              }
            }
            // Seed v5: "Ummeda" now carries the full Dec 3–26 history
            // (29 messages) plus the Dec 26 night game chat (6), 35 in
            // total. Older saves only have the Dec 26 game chat (6), so
            // the full conversation looked missing. Match saved messages
            // to the v5 seed by slot (kind|dir|date|time), keep saved ids
            // for matched slots, add any missing seed slots, and preserve
            // user-added messages that have no seed slot untouched.
            if ((parsed.version || 0) < 5 && pname === "Ummeda") {
              const seedC = seedState().contacts.find((c) => c.name === pname);
              if (seedC) {
                const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
                const seedQueues = new Map<string, ChatMessage[]>();
                for (const sm of seedC.messages) {
                  const q = seedQueues.get(slotKey(sm)) || [];
                  q.push(sm);
                  seedQueues.set(slotKey(sm), q);
                }
                const savedIdBySeedId = new Map<string, string>();
                const usedSavedIds = new Set<string>();
                for (const sm of saved.messages) {
                  const q = seedQueues.get(slotKey(sm));
                  const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
                  if (nextSeed) {
                    savedIdBySeedId.set(nextSeed.id, sm.id);
                    usedSavedIds.add(sm.id);
                  }
                }
                const merged: ChatMessage[] = seedC.messages.map((sm) => {
                  const savedId = savedIdBySeedId.get(sm.id);
                  return savedId ? { ...sm, id: savedId } : sm;
                });
                for (const sm of saved.messages) {
                  if (!usedSavedIds.has(sm.id)) merged.push(sm);
                }
                saved.messages = sortMessages(merged);
              }
            }
            // Seed v4: Samim/Wahid seed messages are now in English.
            // The v3 seed used random ids, so merging by id would keep
            // the old Bengali copies. Instead match saved messages to
            // the English seed by their slot (kind|dir|date|time) and
            // replace that slot's text/caption/label with the English
            // seed version, keeping the saved id. Saved messages with
            // no seed slot (user-added, incl. Jan 1, 2027 edits) are
            // preserved untouched.
            if ((parsed.version || 0) < 4 && (pname === "Samim" || pname === "Wahid")) {
              const seedC = seedState().contacts.find((c) => c.name === pname);
              if (seedC) {
                const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
                const seedQueues = new Map<string, ChatMessage[]>();
                for (const sm of seedC.messages) {
                  const q = seedQueues.get(slotKey(sm)) || [];
                  q.push(sm);
                  seedQueues.set(slotKey(sm), q);
                }
                const savedIdBySeedId = new Map<string, string>();
                const usedSavedIds = new Set<string>();
                for (const sm of saved.messages) {
                  const q = seedQueues.get(slotKey(sm));
                  const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
                  if (nextSeed) {
                    savedIdBySeedId.set(nextSeed.id, sm.id);
                    usedSavedIds.add(sm.id);
                  }
                }
                const merged: ChatMessage[] = seedC.messages.map((sm) => {
                  const savedId = savedIdBySeedId.get(sm.id);
                  return savedId ? { ...sm, id: savedId } : sm;
                });
                for (const sm of saved.messages) {
                  if (!usedSavedIds.has(sm.id)) merged.push(sm);
                }
                saved.messages = sortMessages(merged);
              }
            } else if ((parsed.version || 0) < 3) {
              // Seed v3 daily-timeline refresh: merge the seed's daily
              // hi-hello messages into the saved conversation so every
              // date shows 2–3 check-ins. Saved messages always win on
              // id collision; nothing the user added is ever removed.
              const seedC = seedState().contacts.find((c) => c.name === pname);
              if (seedC) {
                const byId = new Map<string, ChatMessage>();
                for (const mm of seedC.messages) byId.set(mm.id, mm);
                for (const mm of saved.messages) byId.set(mm.id, mm);
                saved.messages = sortMessages([...byId.values()]);
              }
            }
          } else {
            const fresh = seedState();
            const seedC = fresh.contacts.find((c) => c.name === pname);
            if (seedC) {
              const seedIdx = fresh.contacts.findIndex((c) => c.name === pname);
              const idx = Math.min(Math.max(seedIdx, 0), parsed.contacts.length);
              parsed.contacts.splice(idx, 0, seedC);
            }
          }
        }
        if ((parsed.version || 0) < 7) parsed.version = 7;
        // Seed v8: three plain DEMO sample chats (short English messages,
        // calls, missed calls, video calls, emoji, stickers — Dec 2–17).
        // Append any missing DEMO contact from the seed; never touch
        // existing saved contacts or messages.
        if ((parsed.version || 0) < 8) {
          const fresh = seedState();
          for (const seedC of fresh.contacts) {
            if (!seedC.name.startsWith("DEMO")) continue;
            if (!parsed.contacts.some((c) => c.name === seedC.name)) {
              parsed.contacts.push(seedC);
            }
          }
          parsed.version = 8;
        }
        // Seed v9: extra random emoji + stickers added to the three DEMO
        // chats. For saves below v9, replace each DEMO chat's messages
        // with the v9 seed messages (matching saved messages by slot
        // kind|dir|date|time keep their saved ids; user-added messages
        // with no seed slot are preserved). Non-DEMO chats untouched.
        if ((parsed.version || 0) < 9) {
          const fresh = seedState();
          for (const savedC of parsed.contacts) {
            if (!savedC.name.startsWith("DEMO")) continue;
            const seedC = fresh.contacts.find((c) => c.name === savedC.name);
            if (!seedC) continue;
            const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
            const seedQueues = new Map<string, ChatMessage[]>();
            for (const sm of seedC.messages) {
              const q = seedQueues.get(slotKey(sm)) || [];
              q.push(sm);
              seedQueues.set(slotKey(sm), q);
            }
            const savedIdBySeedId = new Map<string, string>();
            const usedSavedIds = new Set<string>();
            for (const sm of savedC.messages) {
              const q = seedQueues.get(slotKey(sm));
              const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
              if (nextSeed) {
                savedIdBySeedId.set(nextSeed.id, sm.id);
                usedSavedIds.add(sm.id);
              }
            }
            const merged: ChatMessage[] = seedC.messages.map((sm) => {
              const savedId = savedIdBySeedId.get(sm.id);
              return savedId ? { ...sm, id: savedId } : sm;
            });
            for (const sm of savedC.messages) {
              if (!usedSavedIds.has(sm.id)) merged.push(sm);
            }
            savedC.messages = sortMessages(merged);
          }
          parsed.version = 9;
        }
        // Seed v10: longer daily rhythm in the three DEMO chats (Dec 2–17
        // with a short message most days, plus voice notes and one generic
        // DEMO-marked photo per chat at different times). For saves below
        // v10, replace each DEMO chat's messages with the v10 seed by slot
        // (kind|dir|date|time), keeping saved ids; user-added messages with
        // no seed slot are preserved. Non-DEMO chats untouched.
        if ((parsed.version || 0) < 10) {
          const fresh = seedState();
          for (const savedC of parsed.contacts) {
            if (!savedC.name.startsWith("DEMO")) continue;
            const seedC = fresh.contacts.find((c) => c.name === savedC.name);
            if (!seedC) continue;
            const slotKey = (mm: ChatMessage) => `${mm.kind}|${mm.dir}|${mm.date}|${mm.time}`;
            const seedQueues = new Map<string, ChatMessage[]>();
            for (const sm of seedC.messages) {
              const q = seedQueues.get(slotKey(sm)) || [];
              q.push(sm);
              seedQueues.set(slotKey(sm), q);
            }
            const savedIdBySeedId = new Map<string, string>();
            const usedSavedIds = new Set<string>();
            for (const sm of savedC.messages) {
              const q = seedQueues.get(slotKey(sm));
              const nextSeed = q?.find((s) => !savedIdBySeedId.has(s.id));
              if (nextSeed) {
                savedIdBySeedId.set(nextSeed.id, sm.id);
                usedSavedIds.add(sm.id);
              }
            }
            const merged: ChatMessage[] = seedC.messages.map((sm) => {
              const savedId = savedIdBySeedId.get(sm.id);
              return savedId ? { ...sm, id: savedId } : sm;
            });
            for (const sm of savedC.messages) {
              if (!usedSavedIds.has(sm.id)) merged.push(sm);
            }
            savedC.messages = sortMessages(merged);
          }
          parsed.version = 10;
        }
        // Seed v11: two more DEMO sample chats (DEMO · Smile and
        // DEMO · Rina) in the same short daily rhythm. For saves below
        // v11, append any missing DEMO contact from the seed; never
        // touch existing saved contacts or messages.
        if ((parsed.version || 0) < 11) {
          const fresh = seedState();
          for (const seedC of fresh.contacts) {
            if (!seedC.name.startsWith("DEMO")) continue;
            if (!parsed.contacts.some((c) => c.name === seedC.name)) {
              parsed.contacts.push(seedC);
            }
          }
          parsed.version = 11;
        }
        // One-time migration (2026-12-27): the old demo contacts were
        // replaced by the screenshot contact list. Keep Ummeda Sailoo
        // (with her full message history) and any contact the user
        // added themselves, drop the 8 old demo names, and append the
        // new screenshot contacts that are not already present.
        const OLD_DEMO = ["রহিমের মা", "করিমের বউ", "সালমা বেগম", "জামাই বাবু", "পুত্রবধূ নুসরাত", "আবদুল চাচা", "মিজান ভাই"];
        const hasOldDemo = parsed.contacts.some((c) => OLD_DEMO.includes(c.name));
        if (hasOldDemo) {
          const fresh = seedState();
          const freshNames = new Set(fresh.contacts.map((c) => c.name));
          const kept = parsed.contacts.filter(
            (c) => !OLD_DEMO.includes(c.name) && !freshNames.has(c.name)
          );
          const merged = fresh.contacts.map((c) =>
            PROTECTED_NAMES.includes(c.name)
              ? { ...c, messages: parsed.contacts.find((p) => p.name === c.name)?.messages || c.messages }
              : c
          );
          parsed.contacts = [...merged, ...kept];
          if (!parsed.contacts.some((c) => c.id === parsed.activeId)) {
            parsed.activeId = parsed.contacts.find((c) => c.name === "Ummeda Sailoo")?.id || merged[0]?.id || "";
          }
        }
        // older saves have no per-contact lastSeen yet — fall back to the header status
        parsed.contacts = parsed.contacts.map((c) => ({
          ...c,
          lastSeen: c.lastSeen || c.statusText,
        }));
        return parsed;
      }
    }
  } catch { /* ignore */ }
  return seedState();
}

function CallingScreen({
  name, avatar, kind, onEnd,
}: {
  name: string;
  avatar?: string;
  kind: "audio" | "video";
  onEnd: () => void;
}) {
  const [secs, setSecs] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [muted, setMuted] = useState(false);
  const [speaker, setSpeaker] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnswered(true), 2600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!answered) return;
    const iv = setInterval(() => setSecs((s) => s + 1), 1000);
    return () => clearInterval(iv);
  }, [answered]);

  const fmt = (s: number) => {
    const mm = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  };

  return (
    <div className="call-overlay" role="dialog" aria-label={kind === "video" ? "Video call" : "Audio call"}>
      <div className="call-screen">
        <div className="call-top">
          <span className="call-kind">{kind === "video" ? "📹 Video call" : "📞 Audio call"}</span>
        </div>
        <div className="call-center">
          <div className="call-avatar-wrap">
            <ContactAvatar src={avatar} name={name} />
          </div>
          <div className="call-name-lg">{name}</div>
          <div className="call-status">{answered ? fmt(secs) : "Calling…"}</div>
        </div>
        <div className="call-controls">
          <button
            type="button"
            className={`call-ctl${muted ? " on" : ""}`}
            aria-pressed={muted}
            aria-label={muted ? "Unmute" : "Mute"}
            onClick={() => setMuted((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden><rect x="9" y="2.5" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0h-2a4.5 4.5 0 0 1-9 0h-2zM11 17.5h2V21h-2z" /></svg>
          </button>
          <button type="button" className="call-end" aria-label="End call" onClick={onEnd}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M12 9c-1.6 0-3.2.3-4.6.8v3.1c0 .4-.2.7-.6.9-.3.2-.7.1-1-.1l-2.1-1.6c-.3-.3-.5-.6-.5-1v-3.5c0-.5.3-1 .8-1.3C7.3 4.5 9.6 4 12 4s4.7.5 8 2.3c.5.3.8.8.8 1.3v3.5c0 .4-.2.7-.5 1l-2.1 1.6c-.3.2-.7.3-1 .1-.4-.2-.6-.5-.6-.9v-3.1C15.2 9.3 13.6 9 12 9z" transform="rotate(135 12 12)" /></svg>
          </button>
          <button
            type="button"
            className={`call-ctl${speaker ? " on" : ""}`}
            aria-pressed={speaker}
            aria-label={speaker ? "Earpiece" : "Speaker"}
            onClick={() => setSpeaker((v) => !v)}
          >
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" aria-hidden><path d="M3 9v6h4l5 4V5L7 9H3z" /><path d="M16 8.8a4.5 4.5 0 0 1 0 6.4M18.5 6a8 8 0 0 1 0 12" stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}

function QRScanner({ onClose, onToast }: { onClose: () => void; onToast: (m: string) => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [err, setErr] = useState("");

  useEffect(() => {
    let raf = 0;
    let stream: MediaStream | null = null;
    let stopped = false;
    const tick = () => {
      if (stopped) return;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (video && canvas && video.readyState === video.HAVE_ENOUGH_DATA) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(img.data, img.width, img.height);
          if (code) {
            stopped = true;
            stream?.getTracks().forEach((t) => t.stop());
            onToast(`✅ QR স্ক্যান হয়েছে: ${code.data.slice(0, 60)}`);
            onClose();
            return;
          }
        }
      }
      raf = requestAnimationFrame(tick);
    };
    navigator.mediaDevices?.getUserMedia({ video: { facingMode: "environment" } })
      .then((s) => {
        stream = s;
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          videoRef.current.play().catch(() => {});
        }
        tick();
      })
      .catch(() => setErr("ক্যামেরা খুলতে পারিনি — ব্রাউজারে ক্যামেরা অনুমতি দিন (HTTPS লাগবে)।"));
    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [onClose, onToast]);

  return (
    <div className="qr-overlay">
      <div className="qr-box">
        <div className="qr-head">
          <strong>📷 QR কোড স্ক্যান করুন</strong>
          <button type="button" className="sheet-x" onClick={onClose} aria-label="বন্ধ করুন">✕</button>
        </div>
        <video ref={videoRef} playsInline muted className="qr-video" />
        <canvas ref={canvasRef} hidden />
        <div className="qr-frame" aria-hidden />
        {err ? <p className="qr-err">{err}</p> : <p className="qr-hint">QR কোডটি ফ্রেমের ভেতরে ধরুন…</p>}
      </div>
    </div>
  );
}

export default function ImoStudio() {
  const [state, setState] = useState<StudioState>(() => loadState());
  const [screen, setScreen] = useState<"list" | "chat">("list");
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editingContact, setEditingContact] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [activeCall, setActiveCall] = useState<{ contactId: string; kind: "audio" | "video" } | null>(null);
  const [scrollSignal, setScrollSignal] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const myFileRef = useRef<HTMLInputElement>(null);
  const editMode = state.editMode ?? false;
  const setEditMode = (on: boolean) => {
    setState((s) => ({ ...s, editMode: on }));
    if (!on) setEditingMsgId(null);
    setToast(on ? "✏️ এডিট মোড চালু — যেকোনো মেসেজে ক্লিক করুন" : "👁️ এডিট মোড বন্ধ — সাধারণ ভিউ");
  };

  // auto-save
  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota */ }
  }, [state]);

  // PWA install prompt
  useEffect(() => {
    const h = (e: any) => { e.preventDefault(); setDeferredPrompt(e); };
    window.addEventListener("beforeinstallprompt", h);
    return () => window.removeEventListener("beforeinstallprompt", h);
  }, []);

  // installed-app (standalone) detection: hide the fake phone bars there
  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true ||
      Capacitor.isNativePlatform();
    document.body.classList.toggle("pwa-standalone", standalone);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  // Hardware back button (Android APK + installed PWA):
  // chat -> chat list, any overlay/editor -> close it, chat list -> press
  // back twice within 2s to exit. In a plain browser tab, back goes to
  // the chat list too instead of leaving the page.
  const lastBackAtRef = useRef(0);
  const navRef = useRef({ screen, showQR, showSettings, showAdd, editingContact, editingMsgId });
  navRef.current = { screen, showQR, showSettings, showAdd, editingContact, editingMsgId };
  useEffect(() => {
    const goBack = (): boolean => {
      const nav = navRef.current;
      if (nav.showQR) { setShowQR(false); return true; }
      if (nav.editingMsgId) { setEditingMsgId(null); return true; }
      if (nav.showAdd) { setShowAdd(false); return true; }
      if (nav.editingContact) { setEditingContact(false); return true; }
      if (nav.showSettings) { setShowSettings(false); return true; }
      if (nav.screen === "chat") { setScreen("list"); return true; }
      return false;
    };

    if (Capacitor.isNativePlatform()) {
      let listener: { remove: () => Promise<void> } | undefined;
      CapApp.addListener("backButton", () => {
        if (goBack()) return;
        const now = Date.now();
        if (now - lastBackAtRef.current < 2000) {
          CapApp.exitApp();
        } else {
          lastBackAtRef.current = now;
          setToast("আবার back চাপলে অ্যাপ থেকে বের হবে");
        }
      }).then((h) => { listener = h; });
      return () => { listener?.remove(); };
    }

    const onPop = () => {
      if (!goBack()) window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const active = useMemo(
    () => state.contacts.find((c) => c.id === state.activeId) || state.contacts[0],
    [state]
  );

  const patchContact = (id: string, fn: (c: Contact) => Contact) =>
    setState((s) => ({ ...s, contacts: s.contacts.map((c) => (c.id === id ? fn(c) : c)) }));

  const togglePin = (id: string) => {
    const target = state.contacts.find((c) => c.id === id);
    if (!target) return;
    const next = !target.pinned;
    patchContact(id, (c) => ({ ...c, pinned: next }));
    setToast(next ? `📌 ${target.name} পিন করা হয়েছে — লিস্টের উপরে থাকবে` : `📌 ${target.name}-এর পিন সরানো হয়েছে`);
  };

  const openChat = (id: string) => {
    setState((s) => ({ ...s, activeId: id }));
    setScreen("chat");
  };

  const addContact = () => {
    const c: Contact = {
      id: uid(),
      name: "নতুন কন্ট্যাক্ট",
      relation: "",
      statusText: "Last seen just now",
      lastSeen: "Last seen just now",
      verified: true,
      messages: [],
    };
    setState((s) => ({ ...s, contacts: [...s.contacts, c], activeId: c.id }));
    setScreen("chat");
    setEditingContact(true);
    setToast("নতুন কন্ট্যাক্ট যোগ হয়েছে — নাম ও ছবি বসান");
  };

  const saveContact = (c: Contact) => {
    patchContact(c.id, () => c);
    setEditingContact(false);
    setToast("✅ সেভ হয়েছে");
  };

  const deleteContact = (id: string) => {
    const target = state.contacts.find((c) => c.id === id);
    if (target?.protected || ["Ummeda Sailoo", "Ummeda", "Samim", "Wahid", "Ismail"].includes(target?.name || "")) {
      setToast(`🔒 ${target?.name}-এর conversation মুছে ফেলা যাবে না`);
      return;
    }
    if (!window.confirm("এই কন্ট্যাক্ট ও তার সব মেসেজ মুছে ফেলবেন?")) return;
    setState((s) => {
      const rest = s.contacts.filter((c) => c.id !== id);
      return { ...s, contacts: rest, activeId: rest[0]?.id || "" };
    });
    setEditingContact(false);
    setScreen("list");
    setToast("কন্ট্যাক্ট মুছে ফেলা হয়েছে");
  };

  const addMessage = (m: ChatMessage) => {
    if (!active) return;
    patchContact(active.id, (c) => ({ ...c, messages: sortMessages([...c.messages, m]) }));
    setShowAdd(false);
    setScrollSignal((n) => n + 1);
    setToast(`✅ মেসেজ যোগ হয়েছে — ${m.date} ${m.time}`);
  };

  const saveMessage = (m: ChatMessage) => {
    if (!active) return;
    patchContact(active.id, (c) => ({
      ...c,
      messages: sortMessages(c.messages.map((x) => (x.id === m.id ? m : x))),
    }));
    setEditingMsgId(null);
    setToast(`✅ সেভ হয়েছে — ${m.date} ${m.time} জায়গায় বসানো হয়েছে`);
  };

  const deleteMessage = (id: string) => {
    if (!active) return;
    if (!window.confirm("এই মেসেজটি মুছে ফেলবেন?")) return;
    patchContact(active.id, (c) => ({ ...c, messages: c.messages.filter((x) => x.id !== id) }));
    setEditingMsgId(null);
    setToast("মেসেজ মুছে ফেলা হয়েছে");
  };

  const sendQuickEmoji = (value: string) => {
    if (!active) return;
    const isText = /[A-Za-z?]/.test(value);
    const m: ChatMessage = {
      id: uid(), kind: isText ? "text" : "emoji", dir: "out",
      date: todayISO(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toUpperCase(),
      text: value, read: true,
    };
    patchContact(active.id, (c) => ({ ...c, messages: [...c.messages, m] }));
    setScrollSignal((n) => n + 1);
  };

  const sendText = (value: string) => {
    const text = value.trim();
    if (!active || !text) return;
    const m: ChatMessage = {
      id: uid(), kind: "text", dir: "out",
      date: todayISO(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toUpperCase(),
      text, read: true,
    };
    patchContact(active.id, (c) => ({ ...c, messages: [...c.messages, m] }));
    setScrollSignal((n) => n + 1);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "imo-chat-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    setToast("⬇️ ব্যাকআপ ডাউনলোড হয়েছে");
  };

  const importJSON = (file: File) => {
    file.text().then((txt) => {
      try {
        const parsed = JSON.parse(txt) as StudioState;
        if (!parsed || !Array.isArray(parsed.contacts)) throw new Error("bad");
        // Protected: a backup must not wipe any protected conversation.
        // Each protected name merges only with its own current messages
        // (Ummeda ≠ Ummeda Sailoo ≠ Samim ≠ Wahid ≠ Ismail), so Jan 1, 2027 edits
        // are never lost.
        for (const pname of ["Ummeda Sailoo", "Ummeda", "Samim", "Wahid", "Ismail"]) {
          const imp = parsed.contacts.find((c) => c.name === pname);
          const cur = state.contacts.find((c) => c.name === pname);
          if (imp) {
            imp.protected = true;
            if (cur) {
              const byId = new Map<string, ChatMessage>();
              for (const mm of cur.messages) byId.set(mm.id, mm);
              for (const mm of imp.messages) byId.set(mm.id, mm);
              imp.messages = sortMessages([...byId.values()]);
            }
          } else if (cur) {
            const seedIdx = seedState().contacts.findIndex((c) => c.name === pname);
            parsed.contacts.splice(Math.min(Math.max(seedIdx, 0), parsed.contacts.length), 0, cur);
          }
        }
        setState(parsed);
        setScreen("list");
        setToast("✅ ব্যাকআপ রিস্টোর হয়েছে");
      } catch {
        setToast("❌ ভুল ফাইল — সঠিক ব্যাকআপ ফাইল দিন");
      }
    });
  };

  const resetAll = () => {
    if (!window.confirm("সব ডেটা মুছে আগের ডেমো অবস্থায় ফিরিয়ে নেবেন?")) return;
    const s = seedState();
    // Protected: both Ummeda conversations survive a reset, each keeping
    // only its own current messages (never mixed together).
    s.contacts = s.contacts.map((c) => {
      const cur = state.contacts.find((p) => p.name === c.name);
      return c.protected && cur ? { ...c, messages: cur.messages } : c;
    });
    setState(s);
    setScreen("list");
    setShowSettings(false);
    setToast("ডেমো ডেটা রিস্টোর হয়েছে");
  };

  const installApp = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
    } else {
      setToast("ব্রাউজারের মেনু থেকে “Add to Home screen” / “Install app” দিন");
    }
  };

  const dark = state.theme === "dark";
  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", dark);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#141414" : "#ffffff");
  }, [dark]);
  const toggleDark = () => {
    setState((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }));
    setToast(dark ? "☀️ লাইট মোড চালু" : "🌙 ডার্ক মোড চালু");
  };

  const sendSticker = (stickerId: string) => {
    if (!active) return;
    const s = findSticker(stickerId);
    if (!s) return;
    const m: ChatMessage = {
      id: uid(), kind: "sticker", dir: "out",
      date: todayISO(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toUpperCase(),
      stickerId: s.id, stickerEmoji: s.emoji, stickerBg: s.bg, stickerLabel: s.label, text: s.emoji,
      read: true,
    };
    patchContact(active.id, (c) => ({ ...c, messages: [...c.messages, m] }));
    setScrollSignal((n) => n + 1);
    setToast("🎨 স্টিকার পাঠানো হয়েছে");
  };

  const startCall = (contactId: string, kind: "audio" | "video") => {
    setActiveCall({ contactId, kind });
  };

  const endCall = () => {
    const call = activeCall;
    setActiveCall(null);
    if (!call) return;
    const m: ChatMessage = {
      id: uid(), kind: "call", dir: "out",
      date: todayISO(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toUpperCase(),
      callType: call.kind === "video" ? "video" : "audio",
      callDuration: "Tap to call again",
      read: true,
    };
    patchContact(call.contactId, (c) => ({ ...c, messages: [...c.messages, m] }));
    setScrollSignal((n) => n + 1);
    setToast("📞 কল শেষ হয়েছে");
  };

  const editingMsg = active?.messages.find((x) => x.id === editingMsgId) || null;

  return (
    <div className={`studio-root${dark ? " dark-mode" : ""}`}>
      {screen === "list" || !active ? (
        <ContactList
          contacts={state.contacts}
          myName={state.myName}
          myAvatar={state.myAvatar}
          onOpen={openChat}
          onAdd={addContact}
          onOpenSettings={() => setShowSettings(true)}
          editMode={editMode}
          onInstall={installApp}
          canInstall={!!deferredPrompt}
          onToast={(msg) => setToast(msg)}
          onScanQR={() => setShowQR(true)}
          onStartCall={(id, kind) => startCall(id, kind)}
          onTogglePin={togglePin}
        />
      ) : (
        <div className="chat-wrap">
          <ChatScreen
            contact={active}
            myAvatar={state.myAvatar}
            myName={state.myName}
            onBack={() => setScreen("list")}
            onEditContact={() => setEditingContact(true)}
            onEditMessage={(id) => { if (editMode) setEditingMsgId(id); }}
            editMode={editMode}
            onSendQuick={sendQuickEmoji}
            onSendText={sendText}
            onSendSticker={sendSticker}
            scrollSignal={scrollSignal}
            onStartCall={(kind) => startCall(active.id, kind)}
            onAddMessage={() => setShowAdd(true)}
          />
        </div>
      )}

      {editingMsg && (
        <MessageEditor msg={editingMsg} onSave={saveMessage} onDelete={deleteMessage} onClose={() => setEditingMsgId(null)} />
      )}
      {showAdd && active && <AddMessageSheet onAdd={addMessage} onClose={() => setShowAdd(false)} />}
      {editingContact && active && (
        <ContactEditor contact={active} onSave={saveContact} onDelete={deleteContact} onClose={() => setEditingContact(false)} />
      )}

      {showSettings && (
        <div className="me-overlay">
        <MePage
          myName={state.myName}
          myAvatar={state.myAvatar}
          imoId={state.imoId || "imoid_U02XmUzxt4"}
          phone={state.phone || "646012961"}
          dark={dark}
          onClose={() => setShowSettings(false)}
          onToggleDark={toggleDark}
          onAvatarChange={(url) => setState((s) => ({ ...s, myAvatar: url }))}
          onProfileChange={(p) => {
            setState((s) => ({ ...s, myName: p.myName, imoId: p.imoId, phone: p.phone }));
            setToast("✅ প্রোফাইল সেভ হয়েছে");
          }}
          onSwitchAccount={() => setToast("এই ডেমোতে অ্যাকাউন্ট সুইচ নেই — একটি প্রোফাইলই ব্যবহার হয়")}
          onSecurity={() => setToast("এই ডেমোতে সিকিউরিটি অপশন নেই")}
          onSettings={() => setShowSettings(false)}
          onDiamonds={() => setToast("My Diamonds — এই ডেমোতে নেই")}
          onPremium={() => setToast("Premium — এই ডেমোতে নেই")}
          onFiles={() => setToast("My Files — এই ডেমোতে নেই")}
          onIBubble={() => setToast("iBubble — এই ডেমোতে নেই")}
          onShare={() => setToast("এই পেজের লিঙ্ক কপি করে বন্ধুকে পাঠান")}
          onHelp={() => setToast("সাহায্য দরকার হলে অ্যাপের মালিককে জানান")}
          editMode={editMode}
          onToggleEditMode={() => setEditMode(!editMode)}
          onInstall={installApp}
          onExport={exportJSON}
          onImportFile={importJSON}
          onReset={resetAll}
        />
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
      {showQR && <QRScanner onClose={() => setShowQR(false)} onToast={(m) => setToast(m)} />}
      {activeCall && (() => {
        const cc = state.contacts.find((x) => x.id === activeCall.contactId);
        if (!cc) return null;
        return (
          <CallingScreen
            name={cc.name}
            avatar={cc.avatar}
            kind={activeCall.kind}
            onEnd={endCall}
          />
        );
      })()}
    </div>
  );
}
