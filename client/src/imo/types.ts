export type MsgKind = "text" | "voice" | "call" | "emoji" | "image" | "sticker";
export type ThemeMode = "light" | "dark";
export type CallType = "missed" | "canceled" | "unanswered" | "audio" | "video" | "incoming" | "outgoing" | "blocked";
export type Direction = "in" | "out";

export interface ChatMessage {
  id: string;
  kind: MsgKind;
  dir: Direction;
  /** Date for grouping: "2026-12-03" (YYYY-MM-DD) */
  date: string;
  /** Display time: "10:10 PM" */
  time: string;
  /** Text body (kind=text) or emoji (kind=emoji) */
  text?: string;
  /** Voice duration in seconds (kind=voice) */
  duration?: number;
  /** Call status (kind=call) */
  callType?: CallType;
  /** Call duration text e.g. "4 min 48 sec" (kind=call) */
  callDuration?: string;
  /** Read receipt circle shown (outgoing) */
  read?: boolean;
  /** Waveform seed so bars look varied (kind=voice) */
  seed?: number;
  /** Photo data URL (kind=image) */
  image?: string;
  /** Caption under photo (kind=image) */
  caption?: string;
  /** Show a centered video play icon over the image (kind=image) */
  isVideo?: boolean;
  /** Sticker id from STICKER_PACKS (kind=sticker) */
  stickerId?: string;
  stickerEmoji?: string;
  stickerBg?: string;
  stickerLabel?: string;
}

export interface StickerDef {
  id: string;
  emoji: string;
  label: string;
  bg: string;
}

export const STICKER_PACKS: { name: string; items: StickerDef[] }[] = [
  {
    name: "😊 মজার",
    items: [
      { id: "fun-laugh", emoji: "😂", label: "হাসি", bg: "linear-gradient(145deg,#ffe29f,#ffa751)" },
      { id: "fun-grin", emoji: "😆", label: "দাঁত বের করা হাসি", bg: "linear-gradient(145deg,#a8edea,#fed6e3)" },
      { id: "fun-cry", emoji: "😭", label: "কান্না", bg: "linear-gradient(145deg,#89f7fe,#66a6ff)" },
      { id: "fun-wow", emoji: "😮", label: "অবাক", bg: "linear-gradient(145deg,#fddb92,#d1fdff)" },
      { id: "fun-cool", emoji: "😎", label: "কুল", bg: "linear-gradient(145deg,#c2e9fb,#a1c4fd)" },
      { id: "fun-think", emoji: "🤔", label: "ভাবনা", bg: "linear-gradient(145deg,#e0c3fc,#8ec5fc)" },
      { id: "fun-angry", emoji: "😡", label: "রাগ", bg: "linear-gradient(145deg,#f6d365,#fda085)" },
      { id: "fun-sleep", emoji: "😴", label: "ঘুম", bg: "linear-gradient(145deg,#a1c4fd,#c2e9fb)" },
    ],
  },
  {
    name: "❤️ ভালোবাসা",
    items: [
      { id: "love-heart", emoji: "❤️", label: "ভালোবাসা", bg: "linear-gradient(145deg,#ff9a9e,#fecfef)" },
      { id: "love-kiss", emoji: "💋", label: "চুমু", bg: "linear-gradient(145deg,#fecfef,#ff9a9e)" },
      { id: "love-rose", emoji: "🌹", label: "গোলাপ", bg: "linear-gradient(145deg,#fbc2eb,#a6c1ee)" },
      { id: "love-gift", emoji: "🎁", label: "উপহার", bg: "linear-gradient(145deg,#f6d365,#fda085)" },
      { id: "love-couple", emoji: "💑", label: "জুটি", bg: "linear-gradient(145deg,#fad0c4,#ffd1ff)" },
      { id: "love-ring", emoji: "💍", label: "আংটি", bg: "linear-gradient(145deg,#fdfbfb,#ebedee)" },
      { id: "love-fire", emoji: "🔥", label: "আগুন", bg: "linear-gradient(145deg,#f83600,#f9d423)" },
      { id: "love-star", emoji: "⭐", label: "তারা", bg: "linear-gradient(145deg,#f9d423,#ffec61)" },
    ],
  },
  {
    name: "🙏 শুভেচ্ছা",
    items: [
      { id: "wish-pray", emoji: "🙏", label: "নমস্কার/দোয়া", bg: "linear-gradient(145deg,#ffe29f,#ffa751)" },
      { id: "wish-thumb", emoji: "👍", label: "ভালো", bg: "linear-gradient(145deg,#a8edea,#fed6e3)" },
      { id: "wish-clap", emoji: "👏", label: "তালি", bg: "linear-gradient(145deg,#fddb92,#d1fdff)" },
      { id: "wish-party", emoji: "🎉", label: "পার্টি", bg: "linear-gradient(145deg,#89f7fe,#66a6ff)" },
      { id: "wish-cake", emoji: "🎂", label: "জন্মদিন", bg: "linear-gradient(145deg,#fbc2eb,#a6c1ee)" },
      { id: "wish-flower", emoji: "🌸", label: "ফুল", bg: "linear-gradient(145deg,#fad0c4,#ffd1ff)" },
      { id: "wish-sun", emoji: "☀️", label: "সূর্য", bg: "linear-gradient(145deg,#f9d423,#ffec61)" },
      { id: "wish-moon", emoji: "🌙", label: "চাঁদ", bg: "linear-gradient(145deg,#a1c4fd,#e0c3fc)" },
    ],
  },
];

export function findSticker(id?: string): StickerDef | undefined {
  if (!id) return undefined;
  for (const pack of STICKER_PACKS) {
    const f = pack.items.find((s) => s.id === id);
    if (f) return f;
  }
  return undefined;
}

export interface Contact {
  id: string;
  name: string;
  relation?: string;
  statusText: string;
  /** "Last seen 2:48 AM" shown on the People tab */
  lastSeen?: string;
  avatar?: string; // data URL
  verified?: boolean;
  /** Pinned to top of chat list (pin icon in real Imo) */
  pinned?: boolean;
  /** Unread count badge shown in chat list */
  unread?: number;
  /** Chat-list preview override: "photo" shows 📷 Photo, "tap" shows Tap to view */
  previewKind?: "photo" | "tap";
  /** Protected contact — cannot be deleted (Ummeda Sailoo's conversation) */
  protected?: boolean;
  messages: ChatMessage[];
}

export interface StudioState {
  version: number;
  theme?: ThemeMode;
  editMode?: boolean;
  myName: string;
  /** Shown on the Me page profile header */
  imoId?: string;
  phone?: string;
  myAvatar?: string;
  contacts: Contact[];
  activeId: string;
}

export const uid = () =>
  Math.random().toString(36).slice(2, 9) + Date.now().toString(36).slice(-4);

const m = (
  kind: MsgKind,
  dir: Direction,
  date: string,
  time: string,
  extra: Partial<ChatMessage> = {}
): ChatMessage => ({ id: uid(), kind, dir, date, time, read: dir === "out", ...extra });

export function seedState(): StudioState {
  const ummeda: Contact = {
    id: uid(),
    name: "Ummeda Sailoo",
    relation: "",
    statusText: "Last seen 7:11 PM",
    lastSeen: "Last seen 7:11 PM",
    verified: true,
    avatar: "/avatars/av04.png",
    previewKind: "photo",
    protected: true,
    messages: [
      m("call", "in", "2026-12-03", "10:10 PM", { callType: "missed", callDuration: "Tap to call back" }),
      m("emoji", "in", "2026-12-03", "10:14 PM", { text: "🙏" }),
      m("voice", "in", "2026-12-03", "10:14 PM", { duration: 24, seed: 24 }),
      m("text", "out", "2026-12-03", "10:38 PM", { text: "Hi" }),
      m("voice", "out", "2026-12-03", "10:39 PM", { duration: 2, seed: 2 }),
      m("voice", "in", "2026-12-03", "10:39 PM", { duration: 2, seed: 7 }),
      m("call", "in", "2026-12-03", "11:54 PM", { callType: "incoming", callDuration: "4 min 48 sec" }),
      m("voice", "in", "2026-12-04", "12:04 AM", { duration: 57, seed: 57 }),
      m("voice", "out", "2026-12-04", "12:30 AM", { duration: 5, seed: 5 }),
      m("call", "out", "2026-12-04", "12:30 AM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("call", "in", "2026-12-04", "11:34 AM", { callType: "missed", callDuration: "Tap to call back" }),
      m("call", "in", "2026-12-04", "2:45 PM", { callType: "missed", callDuration: "Tap to call back" }),
      m("call", "out", "2026-12-04", "4:16 PM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("voice", "out", "2026-12-04", "4:16 PM", { duration: 4, seed: 14 }),
      m("voice", "out", "2026-12-04", "4:16 PM", { duration: 1, seed: 11 }),
      m("call", "in", "2026-12-04", "9:16 PM", { callType: "missed", callDuration: "Tap to call back" }),
      m("voice", "out", "2026-12-04", "9:16 PM", { duration: 4, seed: 16 }),
      m("call", "in", "2026-12-04", "10:06 PM", { callType: "incoming", callDuration: "6 min 7 sec" }),
      m("call", "in", "2026-12-04", "10:42 PM", { callType: "blocked", callDuration: "Blocked from calling" }),
      m("voice", "out", "2026-12-07", "9:21 PM", { duration: 2, seed: 21 }),
      m("voice", "out", "2026-12-07", "9:21 PM", { duration: 4, seed: 34 }),
      m("call", "out", "2026-12-07", "9:21 PM", { callType: "outgoing", callDuration: "0 min" }),
      m("call", "out", "2026-12-07", "9:24 PM", { callType: "outgoing", callDuration: "2 min 1 sec" }),
      m("voice", "out", "2026-12-07", "9:24 PM", { duration: 2, seed: 22 }),
      m("voice", "out", "2026-12-07", "9:26 PM", { duration: 5, seed: 25 }),
      m("call", "out", "2026-12-26", "6:50 PM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("voice", "out", "2026-12-26", "6:50 PM", { duration: 6, seed: 26 }),
      m("call", "out", "2026-12-26", "6:53 PM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("call", "out", "2026-12-26", "6:59 PM", { callType: "canceled", callDuration: "Tap to call again" }),
    ],
  };

  // New contacts from the collaborator's chat-list screenshot (2026-12-26).
  // Order, previews, times and avatar files match the screenshot.
  // Ummeda Sailoo (index 4, av04) keeps her full history above and is
  // inserted back into this order below.
  const shot = (
    name: string,
    av: string,
    date: string,
    time: string,
    last: ChatMessage,
    extra: Partial<Contact> = {}
  ): Contact => ({
    id: uid(),
    name,
    relation: "",
    statusText: "Last seen recently",
    lastSeen: "Last seen recently",
    avatar: `/avatars/${av}.png`,
    verified: extra.verified,
    pinned: extra.pinned,
    unread: extra.unread,
    previewKind: extra.previewKind,
    messages: [
      m("text", "in", date, time, { text: "আসসালামু আলাইকুম" }),
      last,
    ],
  });

  const shotContacts: Contact[] = [
    // "Samim" — separate protected conversation (like Ummeda).
    // Talking since Dec 1, 2026; after lots of messages he sent the
    // money on Dec 20 ("ধন্যবাদ" thank-you exchange). Rich mix on purpose:
    // text, voice, audio/video calls, emoji, sticker and photo.
    {
      id: uid(),
      name: "Samim",
      relation: "",
      statusText: "Last seen 11:48 PM",
      lastSeen: "Last seen 11:48 PM",
      verified: true,
      avatar: "/avatars/av24.png",
      protected: true,
      messages: [
        // Dec 1 — first day: morning hi, afternoon questions, night call
        m("text", "in", "2026-12-01", "9:02 AM", { text: "আসসালামু আলাইকুম ভাই, কেমন আছেন?" }),
        m("text", "out", "2026-12-01", "9:05 AM", { text: "ওয়ালাইকুম আসসালাম, আলহামদুলিল্লাহ ভালো। আপনি কেমন আছেন?" }),
        m("text", "in", "2026-12-01", "2:14 PM", { text: "ভাই গেমটা খেলতে চাই, কিভাবে খেলবো একটু বলবেন?" }),
        m("voice", "out", "2026-12-01", "2:20 PM", { duration: 18, seed: 41 }),
        m("emoji", "in", "2026-12-01", "2:21 PM", { text: "🙏" }),
        m("call", "in", "2026-12-01", "9:05 PM", { callType: "incoming", callDuration: "3 min 12 sec" }),
        m("text", "out", "2026-12-01", "9:09 PM", { text: "কথা হয়ে ভালো লাগলো ভাই, কাল আবার কথা হবে।" }),
        // Dec 2 — morning hello, noon rate question, night good night
        m("text", "in", "2026-12-02", "8:40 AM", { text: "হ্যালো ভাই, সকাল সকাল কেমন আছেন?" }),
        m("text", "out", "2026-12-02", "8:45 AM", { text: "হ্যালো ভাই, ভালো আছি। আপনি বলুন।" }),
        m("text", "in", "2026-12-02", "1:18 PM", { text: "ভাই আজকের রেট কত? টাকা কবে পাঠাবো?" }),
        m("text", "out", "2026-12-02", "1:22 PM", { text: "রেট আজ ভালো আছে, কাল পাঠিয়ে দিলেই হবে।" }),
        m("text", "in", "2026-12-02", "10:05 PM", { text: "ঠিক আছে ভাই, শুভ রাত্রি।" }),
        // Dec 3 — hi again, voice talk, sticker
        m("text", "out", "2026-12-03", "9:12 AM", { text: "হাই ভাই, আজ কেমন আছেন?" }),
        m("text", "in", "2026-12-03", "9:15 AM", { text: "হ্যালো ভাই, আলহামদুলিল্লাহ ভালো।" }),
        m("voice", "in", "2026-12-03", "7:46 PM", { duration: 9, seed: 12 }),
        m("text", "out", "2026-12-03", "7:50 PM", { text: "শুনলাম ভাই, চিন্তা করবেন না।" }),
        m("sticker", "in", "2026-12-03", "7:52 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "ভালো", text: "👍" }),
        // Dec 4 — short daily check-ins
        m("text", "in", "2026-12-04", "10:03 AM", { text: "হাই ভাই, আজও ভালো আছেন তো?" }),
        m("text", "out", "2026-12-04", "10:10 AM", { text: "হ্যাঁ ভাই ভালো আছি। আপনি খেয়েছেন?" }),
        m("text", "in", "2026-12-04", "4:25 PM", { text: "খেয়েছি ভাই। টাকা এই সপ্তাহেই পাঠাচ্ছি।" }),
        m("emoji", "out", "2026-12-04", "4:27 PM", { text: "😊" }),
        // Dec 5 — thinking sticker day, reassurance
        m("text", "in", "2026-12-05", "9:30 AM", { text: "হ্যালো ভাই, সকালে কেমন লাগছে?" }),
        m("sticker", "in", "2026-12-05", "2:15 PM", { stickerId: "fun-think", stickerEmoji: "🤔", stickerBg: "linear-gradient(145deg,#e0c3fc,#8ec5fc)", stickerLabel: "ভাবনা", text: "🤔" }),
        m("text", "out", "2026-12-05", "2:18 PM", { text: "চিন্তা করবেন না, সব ঠিক আছে।" }),
        m("text", "in", "2026-12-05", "9:40 PM", { text: "ধন্যবাদ ভাই, নিশ্চিন্ত হলাম। শুভ রাত্রি।" }),
        // Dec 6 — quick hello day
        m("text", "out", "2026-12-06", "8:55 AM", { text: "হ্যালো ভাই, আজকের দিন কেমন যাচ্ছে?" }),
        m("text", "in", "2026-12-06", "9:02 AM", { text: "ভালোই ভাই। আপনি ব্যস্ত নাকি?" }),
        m("voice", "out", "2026-12-06", "9:06 AM", { duration: 8, seed: 15 }),
        // Dec 7 — video call day
        m("text", "in", "2026-12-07", "11:15 AM", { text: "হাই ভাই, আজ একটু কথা বলা যাবে?" }),
        m("text", "out", "2026-12-07", "11:20 AM", { text: "হ্যাঁ ভাই বলুন, শুনছি।" }),
        m("call", "out", "2026-12-07", "10:02 PM", { callType: "video", callDuration: "5 min 40 sec" }),
        m("text", "in", "2026-12-07", "10:09 PM", { text: "ভিডিওতে কথা হয়ে খুব ভালো লাগলো ভাই।" }),
        // Dec 8 — quiet check-in
        m("text", "in", "2026-12-08", "9:48 AM", { text: "হ্যালো ভাই, ঘুম ভালো হয়েছে তো?" }),
        m("text", "out", "2026-12-08", "12:30 PM", { text: "হ্যাঁ ভাই, একদম ফ্রেশ। আজ টাকার ব্যাপারটা দেখুন।" }),
        m("text", "in", "2026-12-08", "8:15 PM", { text: "দেখছি ভাই, দুই একদিনের মধ্যে পাঠাবো।" }),
        // Dec 9 — friend question day
        m("text", "out", "2026-12-09", "9:20 AM", { text: "হাই ভাই, সকালের হ্যালো রইলো।" }),
        m("text", "in", "2026-12-09", "3:40 PM", { text: "হ্যালো ভাই, আমার বন্ধুও খেলতে চায়।" }),
        m("text", "out", "2026-12-09", "3:45 PM", { text: "সমস্যা নেই ভাই, ওকেও বুঝিয়ে দেবো।" }),
        m("emoji", "in", "2026-12-09", "3:46 PM", { text: "🙏" }),
        // Dec 10 — voice explanation day
        m("text", "in", "2026-12-10", "10:05 AM", { text: "হ্যালো ভাই, আজ কেমন আছেন?" }),
        m("voice", "out", "2026-12-10", "6:35 PM", { duration: 14, seed: 27 }),
        m("text", "in", "2026-12-10", "6:40 PM", { text: "বুঝেছি ভাই, পরিষ্কার হয়ে গেছে।" }),
        m("text", "out", "2026-12-10", "10:12 PM", { text: "ভালো ভাই, শুভ রাত্রি।" }),
        // Dec 11 — short hello day
        m("text", "in", "2026-12-11", "8:35 AM", { text: "হাই ভাই, সকালে হ্যালো!" }),
        m("text", "out", "2026-12-11", "8:40 AM", { text: "হ্যালো ভাই, সকাল মুবারক।" }),
        m("text", "in", "2026-12-11", "5:22 PM", { text: "টাকাটা কাল পাঠাচ্ছি ভাই, রেডি করে রেখেছি।" }),
        // Dec 12 — heart emoji day
        m("text", "out", "2026-12-12", "9:00 AM", { text: "হাই ভাই, আজ কেমন আছেন?" }),
        m("emoji", "out", "2026-12-12", "9:10 PM", { text: "❤️" }),
        m("text", "in", "2026-12-12", "9:14 PM", { text: "ভাই আপনিও ভালো থাকবেন সবসময়।" }),
        // Dec 13 — waiting day
        m("text", "in", "2026-12-13", "10:18 AM", { text: "হ্যালো ভাই, আজও অপেক্ষায় আছি।" }),
        m("text", "out", "2026-12-13", "10:25 AM", { text: "ধৈর্য ধরুন ভাই, হয়ে যাবে ইনশাআল্লাহ।" }),
        m("voice", "in", "2026-12-13", "7:30 PM", { duration: 10, seed: 22 }),
        // Dec 14 — missed call day
        m("text", "in", "2026-12-14", "9:05 AM", { text: "হাই ভাই, সকালে কেমন আছেন?" }),
        m("call", "in", "2026-12-14", "8:48 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-14", "8:52 PM", { text: "ভাই ফোনে ছিলাম, পরে কল দিচ্ছি।" }),
        m("text", "in", "2026-12-14", "8:55 PM", { text: "সমস্যা নেই ভাই, আমি আছি।" }),
        // Dec 15 — outgoing call day
        m("text", "out", "2026-12-15", "9:30 AM", { text: "হ্যালো ভাই, আজকের হ্যালো রইলো।" }),
        m("call", "out", "2026-12-15", "9:20 PM", { callType: "outgoing", callDuration: "2 min 5 sec" }),
        m("text", "in", "2026-12-15", "9:24 PM", { text: "কথা হয়ে ভালো লাগলো ভাই।" }),
        // Dec 16 — family check-in day
        m("text", "in", "2026-12-16", "8:50 AM", { text: "হাই ভাই, পরিবারের সবাই ভালো তো?" }),
        m("text", "out", "2026-12-16", "8:58 AM", { text: "আলহামদুলিল্লাহ সবাই ভালো। আপনাদের সবাই কেমন?" }),
        m("text", "in", "2026-12-16", "6:15 PM", { text: "আমরাও ভালো ভাই, ধন্যবাদ জিজ্ঞেস করার জন্য।" }),
        // Dec 17 — almost ready day
        m("text", "out", "2026-12-17", "9:40 AM", { text: "হ্যালো ভাই, টাকার খবর কী?" }),
        m("text", "in", "2026-12-17", "9:45 AM", { text: "প্রায় রেডি ভাই, দুই দিনের মধ্যে পাঠাবো।" }),
        m("emoji", "in", "2026-12-17", "9:46 PM", { text: "😊" }),
        // Dec 18 — promise day
        m("text", "in", "2026-12-18", "9:12 AM", { text: "হাই ভাই, সকালে হ্যালো।" }),
        m("text", "in", "2026-12-18", "7:05 PM", { text: "ভাই এই সপ্তাহে পাঠিয়ে দিচ্ছি ইনশাআল্লাহ।" }),
        m("text", "out", "2026-12-18", "7:08 PM", { text: "ঠিক আছে ভাই, অপেক্ষা করছি।" }),
        m("text", "in", "2026-12-18", "11:30 PM", { text: "শুভ রাত্রি ভাই, কালই পাঠাচ্ছি।" }),
        // Dec 19 — day before payment
        m("text", "out", "2026-12-19", "9:15 AM", { text: "হ্যালো ভাই, আজ কেমন আছেন?" }),
        m("text", "in", "2026-12-19", "9:20 AM", { text: "ভালো ভাই। কাল সকালে টাকা পাঠিয়ে দেবো।" }),
        m("voice", "out", "2026-12-19", "9:25 AM", { duration: 6, seed: 18 }),
        // Dec 20 — money sent day: morning hi, afternoon payment, thanks
        m("text", "in", "2026-12-20", "9:02 AM", { text: "হাই ভাই, সকালে হ্যালো। আজই পাঠাচ্ছি।" }),
        m("text", "out", "2026-12-20", "9:08 AM", { text: "হ্যালো ভাই, ঠিক আছে অপেক্ষা করছি।" }),
        m("text", "in", "2026-12-20", "4:32 PM", { text: "ভাই টাকা পাঠিয়ে দিয়েছি ✅" }),
        m("text", "out", "2026-12-20", "4:35 PM", { text: "পেয়েছি ভাই, ধন্যবাদ। ঠিকমতো পৌঁছেছে।" }),
        m("emoji", "in", "2026-12-20", "4:36 PM", { text: "😊" }),
        m("text", "in", "2026-12-20", "4:38 PM", { text: "ধন্যবাদ ভাই আপনাকে অনেক অনেক ধন্যবাদ 🙏" }),
        m("voice", "out", "2026-12-20", "4:40 PM", { duration: 7, seed: 33 }),
        m("text", "in", "2026-12-20", "10:45 PM", { text: "শুভ রাত্রি ভাই, ভালো থাকবেন।" }),
      ],
    },
    // "Wahid" — separate protected conversation (like Ummeda).
    // He sent the money on Dec 22, 2026 and was then given a game
    // paper (image). Rich mix: text, voice, missed/blocked calls,
    // video call, sticker, emoji and the game paper photo.
    {
      id: uid(),
      name: "Wahid",
      relation: "",
      statusText: "Last seen 10:58 PM",
      lastSeen: "Last seen 10:58 PM",
      verified: true,
      avatar: "/avatars/av25.png",
      protected: true,
      messages: [
        // Dec 19 — first day: morning hi, afternoon game question, night voice
        m("text", "in", "2026-12-19", "9:02 AM", { text: "আসসালামু আলাইকুম ভাই, কেমন আছেন?" }),
        m("text", "out", "2026-12-19", "9:08 AM", { text: "ওয়ালাইকুম আসসালাম, আলহামদুলিল্লাহ ভালো।" }),
        m("text", "in", "2026-12-19", "2:20 PM", { text: "ভাই গেম খেলতে চাই, কিভাবে শুরু করবো?" }),
        m("text", "out", "2026-12-19", "2:25 PM", { text: "টাকা পাঠালে গেম পেপার দিয়ে দেবো ভাই, চিন্তা নেই।" }),
        m("voice", "in", "2026-12-19", "9:20 PM", { duration: 11, seed: 19 }),
        m("text", "out", "2026-12-19", "9:24 PM", { text: "শুনলাম ভাই, কাল কথা হবে আবার।" }),
        // Dec 20 — morning hello, afternoon missed call, night reply
        m("text", "in", "2026-12-20", "8:45 AM", { text: "হ্যালো ভাই, সকাল সকাল কেমন আছেন?" }),
        m("text", "out", "2026-12-20", "8:50 AM", { text: "হ্যালো ভাই, ভালো আছি। আপনি বলুন।" }),
        m("call", "in", "2026-12-20", "8:05 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-20", "8:30 PM", { text: "ভাই মেসেজ পেয়েছি, কালকের মধ্যে পাঠিয়ে দিন।" }),
        m("text", "in", "2026-12-20", "8:34 PM", { text: "ঠিক আছে ভাই, কালই পাঠাচ্ছি।" }),
        // Dec 21 — morning hi, noon sticker, night video call
        m("text", "in", "2026-12-21", "9:10 AM", { text: "হাই ভাই, আজ কেমন আছেন?" }),
        m("text", "out", "2026-12-21", "9:16 AM", { text: "হ্যালো ভাই, ভালো আছি। টাকা রেডি তো?" }),
        m("sticker", "in", "2026-12-21", "1:12 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "ভালো", text: "👍" }),
        m("text", "in", "2026-12-21", "1:15 PM", { text: "রেডি ভাই, কাল সকালে পাঠাবো।" }),
        m("call", "out", "2026-12-21", "9:44 PM", { callType: "video", callDuration: "4 min 18 sec" }),
        m("text", "in", "2026-12-21", "9:50 PM", { text: "ভিডিওতে কথা হয়ে ভালো লাগলো ভাই।" }),
        // Dec 22 — money + game paper day: morning hi, payment, paper, thanks, night
        m("text", "in", "2026-12-22", "8:30 AM", { text: "হ্যালো ভাই, সকালে হ্যালো। আজ পাঠাচ্ছি।" }),
        m("text", "out", "2026-12-22", "8:36 AM", { text: "হ্যালো ভাই, ঠিক আছে অপেক্ষা করছি।" }),
        m("text", "in", "2026-12-22", "11:26 AM", { text: "ভাই টাকা পাঠিয়ে দিয়েছি, দেখেন তো পেয়েছেন কিনা?" }),
        m("text", "out", "2026-12-22", "11:30 AM", { text: "হ্যাঁ ভাই পেয়েছি, ধন্যবাদ। এখন গেম পেপার পাঠাচ্ছি।" }),
        m("image", "out", "2026-12-22", "11:31 AM", { image: "/wahid-game-paper.jpg", caption: "আপনার গেম পেপার 🎮" }),
        m("emoji", "in", "2026-12-22", "11:33 AM", { text: "🙏" }),
        m("text", "in", "2026-12-22", "11:34 AM", { text: "পেয়েছি ভাই ধন্যবাদ, খেলছি এখন।" }),
        m("voice", "out", "2026-12-22", "11:36 AM", { duration: 6, seed: 8 }),
        m("text", "in", "2026-12-22", "5:15 PM", { text: "ভাই খেলা চলছে, আপনার কথা মতোই খেলছি।" }),
        m("call", "in", "2026-12-22", "9:15 PM", { callType: "blocked", callDuration: "Blocked from calling" }),
        m("text", "out", "2026-12-22", "9:20 PM", { text: "শুভকামনা ভাই, ভালো খেলুন 🎮" }),
        m("text", "in", "2026-12-22", "10:58 PM", { text: "ধন্যবাদ ভাই, শুভ রাত্রি।" }),
      ],
    },
    // "Ummeda" — a SEPARATE conversation from Ummeda Sailoo (below).
    // Yesterday's chat (2026-12-26) from the collaborator's screenshot:
    // game image + "235=== 200 riyal straight" exchange at 10:33–10:35 PM.
    // Protected just like Ummeda Sailoo so neither can be deleted or mixed up.
    {
      id: uid(),
      name: "Ummeda",
      relation: "",
      statusText: "Last seen 7:11 PM",
      lastSeen: "Last seen 7:11 PM",
      verified: true,
      avatar: "/avatars/av23.png",
      protected: true,
      messages: [
        m("image", "out", "2026-12-26", "10:33 PM", { image: "/ummeda-game.jpg" }),
        m("text", "out", "2026-12-26", "10:34 PM", { text: "235=== 200 riyal straight" }),
        m("text", "in", "2026-12-26", "10:34 PM", { text: "100% sure?" }),
        m("text", "out", "2026-12-26", "10:34 PM", { text: "Guarantee" }),
        m("text", "out", "2026-12-26", "10:35 PM", { text: "Don't worry" }),
        m("text", "out", "2026-12-26", "10:35 PM", { text: "Play good luck" }),
      ],
    },
    shot("Shano", "av00", "2026-12-25", "9:10 AM",
      m("text", "out", "2026-12-25", "9:12 AM", { text: "From" }), { verified: true, pinned: true }),
    shot("A Fff", "av01", "2026-12-25", "10:02 AM",
      m("text", "in", "2026-12-25", "10:05 AM", { text: "300 SR pay" }), { pinned: true }),
    shot("প্রবাস নামে জেলখানা", "av02", "2026-12-25", "11:20 AM",
      m("text", "in", "2026-12-25", "11:22 AM", { text: "Photo" }), { verified: true, pinned: true, previewKind: "photo" }),
    shot("হা", "av03", "2026-12-25", "12:15 PM",
      m("text", "in", "2026-12-25", "12:16 PM", { text: "Tap to view" }), { verified: true, pinned: true, previewKind: "tap" }),
    // av04 — Ummeda Sailoo (existing contact, inserted at index 4)
    ummeda,
    shot("MAHIDUR RAHOMAN", "av05", "2026-12-25", "1:30 PM",
      m("text", "in", "2026-12-25", "1:32 PM", { text: "Photo" }), { previewKind: "photo" }),
    shot("ridoy ahmed juwel", "av06", "2026-12-25", "2:05 PM",
      m("text", "in", "2026-12-25", "2:06 PM", { text: "Photo" }), { verified: true, previewKind: "photo" }),
    shot("سبحان الله العظيم", "av07", "2026-12-26", "3:48 PM",
      m("text", "out", "2026-12-26", "3:48 PM", { text: "From" }), { verified: true }),
    shot("Annaboina.Babu.Yada...", "av08", "2026-12-26", "3:17 PM",
      m("call", "in", "2026-12-26", "3:17 PM", { callType: "missed", callDuration: "Tap to call back" }), { unread: 2 }),
    shot("Sadulislam", "av09", "2026-12-26", "12:42 PM",
      m("text", "in", "2026-12-26", "12:42 PM", { text: "Tap to view" }), { verified: true, previewKind: "tap" }),
    shot("Md Mboinbvh", "av10", "2026-12-26", "11:07 AM",
      m("text", "in", "2026-12-26", "11:07 AM", { text: "Tap to view" }), { previewKind: "tap" }),
    shot("Babar Waseem", "av11", "2026-12-26", "8:23 AM",
      m("text", "in", "2026-12-26", "8:23 AM", { text: "What are you saying" })),
    shot("md Minhaz Hossain", "av12", "2026-12-26", "1:14 AM",
      m("text", "in", "2026-12-26", "1:14 AM", { text: "Tap to view" }), { verified: true, previewKind: "tap" }),
    shot("সরদার মিয়া", "av13", "2026-12-25", "6:40 PM",
      m("call", "in", "2026-12-25", "6:40 PM", { callType: "blocked", callDuration: "Blocked from calling" })),
    shot("অভিন পাখি", "av14", "2026-12-25", "5:15 PM",
      m("text", "in", "2026-12-25", "5:15 PM", { text: "What are you saying" }), { verified: true }),
    shot("Z", "av15", "2026-12-25", "4:20 PM",
      m("text", "in", "2026-12-25", "4:20 PM", { text: "Tap to view" }), { verified: true, previewKind: "tap" }),
    shot("Surendra hamal", "av16", "2026-12-25", "3:33 PM",
      m("text", "in", "2026-12-25", "3:33 PM", { text: "What are you saying" })),
    shot("mamun", "av17", "2026-12-25", "2:48 PM",
      m("text", "in", "2026-12-25", "2:48 PM", { text: "Tap to view" }), { previewKind: "tap" }),
    shot("K,K,", "av18", "2026-12-25", "1:55 PM",
      m("text", "in", "2026-12-25", "1:55 PM", { text: "Tap to view" }), { previewKind: "tap" }),
    shot("HALIM", "av19", "2026-12-25", "12:30 PM",
      m("text", "in", "2026-12-25", "12:30 PM", { text: "I don.t understand" }), { verified: true }),
    shot("IMO TEAM", "av20", "2026-12-25", "11:45 AM",
      m("call", "in", "2026-12-25", "11:45 AM", { callType: "blocked", callDuration: "Blocked from calling" })),
    shot("Md sarwas", "av21", "2026-12-25", "10:58 AM",
      m("text", "in", "2026-12-25", "10:58 AM", { text: "Ok" })),
    shot("Sankar", "av22", "2026-12-25", "10:12 AM",
      m("text", "in", "2026-12-25", "10:12 AM", { text: "1200 SR booking 2 year and aftet..." })),
  ];

  const contacts: Contact[] = shotContacts;

  return {
    version: 3,
    theme: "light",
    editMode: false,
    myName: "Busaba Lamai",
    imoId: "imoid_U02XmUzxt4",
    phone: "646012961",
    contacts,
    activeId: ummeda.id,
  };
}

export const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function fmtDatePill(iso: string): string {
  const [y, mo, d] = iso.split("-").map(Number);
  if (!y || !mo || !d) return iso;
  return `${MONTHS[mo - 1]} ${d}`;
}

export function fmtDur(sec?: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${mm}:${String(ss).padStart(2, "0")}`;
}

export function todayISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function nowTime(): string {
  const d = new Date();
  let h = d.getHours();
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(d.getMinutes()).padStart(2, "0")} ${ap}`;
}

/** Display time "10:10 PM" -> native <input type=time> value "22:10". */
export function displayTo24h(t?: string): string {
  if (!t) return "12:00";
  const mins = timeToMinutes(t);
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Native <input type=time> value "22:10" -> display time "10:10 PM". Empty -> "". */
export function h24ToDisplay(v: string): string {
  if (!v) return "";
  const [hStr, mStr] = v.split(":");
  let h = Number(hStr);
  if (Number.isNaN(h)) return "";
  const ap = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(Number(mStr || 0)).padStart(2, "0")} ${ap}`;
}

/** Parse a message time like "10:10 PM" into minutes of day (0-1439). Unparseable -> 0. */
export function timeToMinutes(t?: string): number {
  if (!t) return 0;
  const m = t.trim().toUpperCase().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/);
  if (!m) return 0;
  let h = Number(m[1]) % 24;
  const min = Number(m[2]);
  if (m[3] === "PM" && h < 12) h += 12;
  if (m[3] === "AM" && h === 12) h = 0;
  return h * 60 + min;
}

/**
 * Sort messages chronologically by date (ISO yyyy-mm-dd), then by time of day.
 * Stable: messages with equal date+time keep their existing relative order.
 */
export function sortMessages<T extends { date: string; time: string }>(list: T[]): T[] {
  return list
    .map((msg, i) => ({ msg, i }))
    .sort((a, b) => {
      if (a.msg.date !== b.msg.date) return a.msg.date < b.msg.date ? -1 : 1;
      const dt = timeToMinutes(a.msg.time) - timeToMinutes(b.msg.time);
      return dt !== 0 ? dt : a.i - b.i;
    })
    .map((x) => x.msg);
}

export function lastMessagePreview(c: Contact): string {
  if (c.previewKind === "photo") return "📷 Photo";
  if (c.previewKind === "tap") return "Tap to view";
  const last = c.messages[c.messages.length - 1];
  if (!last) return "এখনো মেসেজ নেই — যোগ করুন";
  if (last.kind === "text") return last.text || "";
  if (last.kind === "emoji") return last.text || "😊";
  if (last.kind === "voice") return `🎤 ভয়েস মেসেজ · ${fmtDur(last.duration)}`;
  if (last.kind === "image") return "📷 ছবি";
  if (last.kind === "sticker") return `${last.stickerEmoji || last.text || "🎨"} স্টিকার`;
  const map: Record<string, string> = {
    missed: "Missed Audio Call",
    canceled: "Canceled",
    unanswered: "Unanswered",
    audio: "Audio call",
    video: "Video call",
    incoming: "Audio call",
    outgoing: "Audio call",
    blocked: "Blocked from calling",
  };
  return `📞 ${map[last.callType || "audio"]}`;
}

export interface CallRow {
  key: string;
  contactId: string;
  name: string;
  avatar?: string;
  date: string;
  time: string;
  callType: CallType;
  dir: Direction;
  /** How many consecutive identical calls are grouped here (shown as (n)) */
  count: number;
}

/**
 * Build the Calls-tab history from every contact's call messages,
 * newest first. Calls with the same contact, date, type and direction
 * that happen close together (within 30 minutes of the previous call
 * in the group) are grouped into one row with a count like (7),
 * like real Imo.
 */
export function collectCalls(contacts: Contact[]): CallRow[] {
  const all: (ChatMessage & { contact: Contact })[] = [];
  for (const c of contacts) {
    for (const msg of c.messages) {
      if (msg.kind === "call") all.push({ ...msg, contact: c });
    }
  }
  const sorted = all
    .map((msg, i) => ({ msg, i }))
    .sort((a, b) => {
      if (a.msg.date !== b.msg.date) return a.msg.date > b.msg.date ? -1 : 1;
      const dt = timeToMinutes(b.msg.time) - timeToMinutes(a.msg.time);
      return dt !== 0 ? dt : b.i - a.i;
    })
    .map((x) => x.msg);

  const rows: CallRow[] = [];
  const lastMins: number[] = [];
  for (const msg of sorted) {
    const prev = rows[rows.length - 1];
    const mins = timeToMinutes(msg.time);
    if (
      prev &&
      prev.contactId === msg.contact.id &&
      prev.date === msg.date &&
      prev.callType === (msg.callType || "audio") &&
      prev.dir === msg.dir &&
      Math.abs(lastMins[lastMins.length - 1] - mins) <= 30
    ) {
      prev.count += 1;
      lastMins[lastMins.length - 1] = mins;
    } else {
      rows.push({
        key: msg.id,
        contactId: msg.contact.id,
        name: msg.contact.name,
        avatar: msg.contact.avatar,
        date: msg.date,
        time: msg.time,
        callType: msg.callType || "audio",
        dir: msg.dir,
        count: 1,
      });
      lastMins.push(mins);
    }
  }
  return rows;
}

/** "Today, 12:18 AM" / "Yesterday, 9:15 AM" / "Dec 24, 11:11 PM" */
export function callDateLabel(date: string, time: string): string {
  const today = todayISO();
  if (date === today) return `Today, ${time}`;
  const d = new Date(date + "T00:00:00");
  const t = new Date(today + "T00:00:00");
  const diffDays = Math.round((t.getTime() - d.getTime()) / 86400000);
  if (diffDays === 1) return `Yesterday, ${time}`;
  return `${fmtDatePill(date)}, ${time}`;
}
