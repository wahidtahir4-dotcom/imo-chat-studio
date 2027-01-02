import { useEffect, useRef, useState } from "react";
import { MyAvatar } from "./bits";
import { fileToDataURL } from "./EditorPanel";

function SunIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function Chevron() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9aa3ab" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 5l7 7-7 7" />
    </svg>
  );
}

function SwitchIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M17 3l4 4-4 4" />
      <path d="M21 7H8a4 4 0 0 0-4 4" />
      <path d="M7 21l-4-4 4-4" />
      <path d="M3 17h13a4 4 0 0 0 4-4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M12 22s8-3.6 8-10V5l-8-3-8 3v7c0 6.4 8 10 8 10z" />
      <path d="M9.5 12l2 2 3.5-3.5" />
    </svg>
  );
}

function GearIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h0a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h0a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v0a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

function DiamondIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 3h12l4 6-10 12L2 9l4-6z" fill="#38bdf8" />
      <path d="M2 9h20" stroke="#e0f2fe" strokeWidth="1.6" />
      <path d="M12 21L8 9l2.5-6M12 21l4-12L13.5 3" stroke="#e0f2fe" strokeWidth="1.4" fill="none" />
    </svg>
  );
}

function CrownIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="#f5b301" aria-hidden>
      <path d="M3 18h18l-1.2-9.5L14 12l-2-6-2 6-5.8-3.5L3 18z" />
      <rect x="3" y="18.6" width="18" height="2" rx="1" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f5a301" strokeWidth="2" strokeLinejoin="round" aria-hidden>
      <path d="M3 5a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5z" />
    </svg>
  );
}

function BubbleIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#f56a01" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
  );
}

function ShareIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      <path d="M16 6l-4-4-4 4" />
      <path d="M12 2v13" />
    </svg>
  );
}

function HelpIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00a2ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      <path d="M8.5 9h7M8.5 12.5h4" />
    </svg>
  );
}

export default function MePage({
  myName, myAvatar, imoId, phone, dark,
  onClose, onToggleDark, onAvatarChange, onProfileChange,
  onSwitchAccount, onSecurity, onSettings, onDiamonds, onPremium, onFiles, onIBubble, onShare, onHelp,
  editMode, onToggleEditMode, onInstall, onExport, onImportFile, onReset,
}: {
  myName: string;
  myAvatar?: string;
  imoId: string;
  phone: string;
  dark: boolean;
  onClose: () => void;
  onToggleDark: () => void;
  onAvatarChange: (url?: string) => void;
  onProfileChange: (p: { myName: string; imoId: string; phone: string }) => void;
  onSwitchAccount: () => void;
  onSecurity: () => void;
  onSettings: () => void;
  onDiamonds: () => void;
  onPremium: () => void;
  onFiles: () => void;
  onIBubble: () => void;
  onShare: () => void;
  onHelp: () => void;
  editMode: boolean;
  onToggleEditMode: () => void;
  onInstall: () => void;
  onExport: () => void;
  onImportFile: (f: File) => void;
  onReset: () => void;
}) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(myName);
  const [draftId, setDraftId] = useState(imoId);
  const [draftPhone, setDraftPhone] = useState(phone);

  useEffect(() => {
    if (!editingProfile) {
      setDraftName(myName);
      setDraftId(imoId);
      setDraftPhone(phone);
    }
  }, [editingProfile, myName, imoId, phone]);

  const saveProfile = () => {
    onProfileChange({
      myName: draftName.trim() || myName,
      imoId: draftId.trim() || imoId,
      phone: draftPhone.trim() || phone,
    });
    setEditingProfile(false);
  };

  const row = (
    icon: React.ReactNode,
    label: string,
    onClick: () => void,
    extra?: string
  ) => (
    <button type="button" className="me-row" onClick={onClick}>
      <span className="me-row-ic">{icon}</span>
      <span className="me-row-label">{label}</span>
      {extra && <span className="me-row-extra">{extra}</span>}
      <span className="me-row-chev"><Chevron /></span>
    </button>
  );

  return (
    <div className="list-screen me-screen">
      <div className="me-head">
        <button type="button" className="me-x" onClick={onClose} aria-label="বন্ধ করুন">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M18 6L6 18M6 6l12 12" />
          </svg>
        </button>
        <span className="me-title">Me</span>
        <span className="me-head-spacer" />
        <button
          type="button"
          className="me-theme-btn"
          onClick={onToggleDark}
          aria-label={dark ? "লাইট মোড চালু করুন" : "ডার্ক মোড চালু করুন"}
          title={dark ? "লাইট মোড" : "ডার্ক মোড"}
        >
          {dark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      <div className="me-scroll">
        <div className="me-profile">
          <button
            type="button"
            className="me-avatar-btn"
            onClick={() => fileRef.current?.click()}
            aria-label="আমার ছবি বসান"
            title="ছবি বসাতে ক্লিক করুন"
          >
            <MyAvatar src={myAvatar} name={myName} />
            <span className="me-cam">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="#fff" aria-hidden>
                <path d="M4 7h3l2-2h6l2 2h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1zm8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" />
              </svg>
            </span>
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) fileToDataURL(f, (url) => onAvatarChange(url));
              e.target.value = "";
            }}
          />
          <div className="me-profile-info">
            {editingProfile ? (
              <>
                <label className="me-edit-field">
                  <span>নাম</span>
                  <input value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder="আমার নাম" />
                </label>
                <label className="me-edit-field">
                  <span>imo ID</span>
                  <input value={draftId} onChange={(e) => setDraftId(e.target.value)} placeholder="imoid_..." />
                </label>
                <label className="me-edit-field">
                  <span>Phone</span>
                  <input value={draftPhone} onChange={(e) => setDraftPhone(e.target.value)} placeholder="ফোন নম্বর" inputMode="tel" />
                </label>
                <div className="me-edit-actions">
                  <button type="button" className="btn-soft" onClick={() => setEditingProfile(false)}>বাতিল</button>
                  <button type="button" className="btn-primary me-save-btn" onClick={saveProfile}>সেভ করুন</button>
                </div>
              </>
            ) : (
              <>
                <div className="me-name">{myName}</div>
                <div className="me-sub">imo ID: {imoId}</div>
                <div className="me-sub">
                  Phone: {phone}
                  <svg className="me-verified" width="16" height="16" viewBox="0 0 24 24" fill="#00a2ff" aria-hidden>
                    <path d="M12 2l2.4 2 3.1-.3 1 3 2.9 1.1-1.2 2.9 1.2 2.9-2.9 1.1-1 3-3.1-.3-2.4-2-2.4-2-3.1.3-1-3L2.6 13.6 3.8 10.7 2.6 7.8 5.5 6.7l1-3 3.1.3L12 2zm-1.2 13.6l5-5-1.4-1.4-3.6 3.6-1.6-1.6-1.4 1.4 3 3z" />
                  </svg>
                </div>
              </>
            )}
          </div>
          {!editingProfile && (
            <button
              type="button"
              className="me-profile-chev me-edit-btn"
              onClick={() => setEditingProfile(true)}
              aria-label="নাম, imo ID ও ফোন এডিট করুন"
              title="নাম / imo ID / ফোন এডিট করুন"
            >
              <Chevron />
            </button>
          )}
        </div>

        <div className="me-group">
          {row(<SwitchIcon />, "Switch Account", onSwitchAccount)}
        </div>

        <div className="me-group">
          {row(<ShieldIcon />, "Security & Privacy", onSecurity)}
          {row(<GearIcon />, "Settings", onSettings)}
        </div>

        <div className="me-group">
          <button type="button" className="me-row" onClick={onDiamonds}>
            <span className="me-row-ic">{<DiamondIcon />}</span>
            <span className="me-row-label">My Diamonds</span>
            <span className="me-diamond-badges" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="15" height="15" viewBox="0 0 24 24" fill="none">
                  <path d="M6 3h12l4 6-10 12L2 9l4-6z" fill="#38bdf8" />
                  <path d="M2 9h20" stroke="#e0f2fe" strokeWidth="1.6" />
                </svg>
              ))}
            </span>
            <span className="me-row-chev"><Chevron /></span>
          </button>
          {row(<CrownIcon />, "Premium", onPremium)}
          {row(<FolderIcon />, "My Files", onFiles)}
        </div>

        <div className="me-group">
          {row(<BubbleIcon />, "iBubble", onIBubble)}
          {row(<ShareIcon />, "Share imo", onShare, "Share imo")}
          {row(<HelpIcon />, "Help & Feedback", onHelp)}
        </div>

        <div className="me-group me-tools">
          <button
            type="button"
            className="me-row"
            aria-pressed={editMode}
            onClick={onToggleEditMode}
          >
            <span className="me-row-ic me-tool-ic">✏️</span>
            <span className="me-row-label">
              {editMode ? "এডিট মোড চালু আছে — বন্ধ করুন" : "এডিট মোড চালু করুন"}
            </span>
            <span className="me-row-chev"><Chevron /></span>
          </button>
          <button type="button" className="me-row" onClick={onInstall}>
            <span className="me-row-ic me-tool-ic">📱</span>
            <span className="me-row-label">ফোনে Install করুন</span>
            <span className="me-row-chev"><Chevron /></span>
          </button>
          <button type="button" className="me-row" onClick={onExport}>
            <span className="me-row-ic me-tool-ic">⬇️</span>
            <span className="me-row-label">Backup নিন</span>
            <span className="me-row-chev"><Chevron /></span>
          </button>
          <label className="me-row me-label-row">
            <span className="me-row-ic me-tool-ic">⬆️</span>
            <span className="me-row-label">Backup Restore</span>
            <span className="me-row-chev"><Chevron /></span>
            <input
              type="file"
              accept="application/json"
              hidden
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) onImportFile(f);
                e.target.value = "";
              }}
            />
          </label>
          <button type="button" className="me-row me-danger" onClick={onReset}>
            <span className="me-row-ic me-tool-ic">🔄</span>
            <span className="me-row-label">ডেমো রিস্টোর</span>
            <span className="me-row-chev"><Chevron /></span>
          </button>
        </div>

        <p className="me-note">
          এডিট মোড চালু থাকলেই চ্যাটে মেসেজে ক্লিক করে এডিট, ➕ মেসেজ যোগ, নাম/ছবি বদলানো যাবে।
          বন্ধ থাকলে অ্যাপটি হুবহু আসল Imo-এর মতো দেখাবে। সবকিছু অটো-সেভ হয়।
        </p>
      </div>
    </div>
  );
}
