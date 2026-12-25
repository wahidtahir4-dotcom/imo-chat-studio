import { useEffect, useMemo, useRef, useState } from "react";
import type { ChatMessage, Contact, StudioState } from "./types";
import { findSticker, seedState, sortMessages, todayISO, uid } from "./types";
import ChatScreen from "./ChatScreen";
import ContactList from "./ContactList";
import { AddMessageSheet, ContactEditor, MessageEditor, fileToDataURL } from "./EditorPanel";
import { MyAvatar } from "./bits";

const KEY = "imo-chat-studio-v1";

function loadState(): StudioState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StudioState;
      if (parsed && Array.isArray(parsed.contacts)) {
        if (parsed.theme === undefined) parsed.theme = "light";
        if (parsed.editMode === undefined) parsed.editMode = false;
        return parsed;
      }
    }
  } catch { /* ignore */ }
  return seedState();
}

export default function ImoStudio() {
  const [state, setState] = useState<StudioState>(() => loadState());
  const [screen, setScreen] = useState<"list" | "chat">("list");
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [editingContact, setEditingContact] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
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
      (window.navigator as any).standalone === true;
    document.body.classList.toggle("pwa-standalone", standalone);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const active = useMemo(
    () => state.contacts.find((c) => c.id === state.activeId) || state.contacts[0],
    [state]
  );

  const patchContact = (id: string, fn: (c: Contact) => Contact) =>
    setState((s) => ({ ...s, contacts: s.contacts.map((c) => (c.id === id ? fn(c) : c)) }));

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

  const sendQuickEmoji = (emoji: string) => {
    if (!active) return;
    const m: ChatMessage = {
      id: uid(), kind: "emoji", dir: "out",
      date: todayISO(),
      time: new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }).toUpperCase(),
      text: emoji, read: true,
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

  const editingMsg = active?.messages.find((x) => x.id === editingMsgId) || null;

  return (
    <div className={`studio-root${dark ? " dark-mode" : ""}`}>
      {screen === "list" || !active ? (
        <ContactList
          contacts={state.contacts}
          myName={state.myName}
          myAvatar={state.myAvatar}
          statusTime={state.statusTime}
          battery={state.battery}
          speed={state.speed}
          onOpen={openChat}
          onAdd={addContact}
          onOpenSettings={() => setShowSettings(true)}
          editMode={editMode}
          onInstall={installApp}
          canInstall={!!deferredPrompt}
        />
      ) : (
        <div className="chat-wrap">
          <ChatScreen
            contact={active}
            myAvatar={state.myAvatar}
            myName={state.myName}
            statusTime={state.statusTime}
            battery={state.battery}
            speed={state.speed}
            onBack={() => setScreen("list")}
            onEditContact={() => setEditingContact(true)}
            onEditMessage={(id) => { if (editMode) setEditingMsgId(id); }}
            editMode={editMode}
            onSendQuick={sendQuickEmoji}
            onSendSticker={sendSticker}
            scrollSignal={scrollSignal}
            dark={dark}
            onToggleDark={toggleDark}
            onToggleEditMode={() => setEditMode(!editMode)}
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
        <div className="sheet-backdrop" onClick={() => setShowSettings(false)}>
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-head">
              <h3>⚙️ আমার প্রোফাইল ও সেটিংস</h3>
              <button type="button" className="sheet-x" onClick={() => setShowSettings(false)}>✕</button>
            </div>

            <div className="avatar-edit">
              <MyAvatar src={state.myAvatar} name={state.myName} />
              <div className="avatar-btns">
                <button type="button" className="btn-soft" onClick={() => myFileRef.current?.click()}>📷 আমার ছবি বসান</button>
                {state.myAvatar && (
                  <button type="button" className="btn-soft" onClick={() => setState((s) => ({ ...s, myAvatar: undefined }))}>ছবি সরান</button>
                )}
              </div>
              <input
                ref={myFileRef} type="file" accept="image/*" hidden
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) fileToDataURL(f, (url) => setState((s) => ({ ...s, myAvatar: url })));
                  e.target.value = "";
                }}
              />
            </div>

            <label className="fld"><span>আমার নাম (ডান পাশের বাবলে দেখাবে)</span>
              <input value={state.myName} onChange={(e) => setState((s) => ({ ...s, myName: e.target.value }))} />
            </label>
            <div className="grid2">
              <label className="fld"><span>স্ট্যাটাস বারে সময়</span>
                <input value={state.statusTime} onChange={(e) => setState((s) => ({ ...s, statusTime: e.target.value }))} placeholder="7:36" />
              </label>
              <label className="fld"><span>ব্যাটারি %</span>
                <input value={state.battery} onChange={(e) => setState((s) => ({ ...s, battery: e.target.value }))} placeholder="16" />
              </label>
            </div>
            <label className="fld"><span>নেট স্পিড</span>
              <input value={state.speed} onChange={(e) => setState((s) => ({ ...s, speed: e.target.value }))} placeholder="0.09" />
            </label>

            <button type="button" className="btn-soft wide-btn" onClick={toggleDark}>
              {dark ? "☀️ লাইট মোড চালু করুন" : "🌙 ডার্ক মোড চালু করুন"}
            </button>

            <button
              type="button"
              className="btn-soft wide-btn"
              aria-pressed={editMode}
              onClick={() => setEditMode(!editMode)}
            >
              {editMode ? "✏️ এডিট মোড চালু আছে — বন্ধ করুন" : "✏️ এডিট মোড চালু করুন"}
            </button>
            <p className="hint" style={{ marginTop: -6, marginBottom: 12 }}>
              এডিট মোড চালু থাকলেই চ্যাটে মেসেজে ক্লিক করে এডিট, ➕ মেসেজ যোগ, নাম/ছবি বদলানো যাবে। বন্ধ থাকলে অ্যাপটি হুবহু আসল Imo-এর মতো দেখাবে।
            </p>

            <div className="settings-actions">
              <button type="button" className="btn-soft" onClick={installApp}>📱 ফোনে Install করুন</button>
              <button type="button" className="btn-soft" onClick={exportJSON}>⬇️ Backup নিন</button>
              <label className="btn-soft file-label">
                ⬆️ Backup Restore
                <input type="file" accept="application/json" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) importJSON(f); e.target.value = ""; }} />
              </label>
              <button type="button" className="btn-danger" onClick={resetAll}>🔄 ডেমো রিস্টোর</button>
            </div>
            <p className="hint">সবকিছু অটো-সেভ হয় — ব্রাউজার বন্ধ করে আবার খুললেও থেকে যাবে।</p>
          </div>
        </div>
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}
