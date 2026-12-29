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
    // money on Dec 20 (thank-you exchange). Rich mix on purpose:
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
        m("text", "in", "2026-12-01", "9:02 AM", { text: "Assalamu alaikum brother, how are you?" }),
        m("text", "out", "2026-12-01", "9:05 AM", { text: "Wa alaikum assalam, Alhamdulillah I'm good. How are you?" }),
        m("text", "in", "2026-12-01", "2:14 PM", { text: "Brother, I want to play the game. Please tell me how to play?" }),
        m("voice", "out", "2026-12-01", "2:20 PM", { duration: 18, seed: 41 }),
        m("emoji", "in", "2026-12-01", "2:21 PM", { text: "🙏" }),
        m("call", "in", "2026-12-01", "9:05 PM", { callType: "incoming", callDuration: "3 min 12 sec" }),
        m("text", "out", "2026-12-01", "9:09 PM", { text: "Nice talking to you brother, we'll talk again tomorrow." }),
        // Dec 2 — morning hello, noon rate question, night good night
        m("text", "in", "2026-12-02", "8:40 AM", { text: "Hello brother, how are you this morning?" }),
        m("text", "out", "2026-12-02", "8:45 AM", { text: "Hello brother, I'm good. Tell me." }),
        m("text", "in", "2026-12-02", "1:18 PM", { text: "Brother, what's today's rate? When should I send the money?" }),
        m("text", "out", "2026-12-02", "1:22 PM", { text: "The rate is good today, send it tomorrow." }),
        m("text", "in", "2026-12-02", "10:05 PM", { text: "Okay brother, good night." }),
        // Dec 3 — hi again, voice talk, sticker
        m("text", "out", "2026-12-03", "9:12 AM", { text: "Hi brother, how are you today?" }),
        m("text", "in", "2026-12-03", "9:15 AM", { text: "Hello brother, Alhamdulillah I'm good." }),
        m("voice", "in", "2026-12-03", "7:46 PM", { duration: 9, seed: 12 }),
        m("text", "out", "2026-12-03", "7:50 PM", { text: "I heard you brother, don't worry." }),
        m("sticker", "in", "2026-12-03", "7:52 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        // Dec 4 — short daily check-ins
        m("text", "in", "2026-12-04", "10:03 AM", { text: "Hi brother, are you well today too?" }),
        m("text", "out", "2026-12-04", "10:10 AM", { text: "Yes brother, I'm good. Did you eat?" }),
        m("text", "in", "2026-12-04", "4:25 PM", { text: "I ate, brother. I'm sending the money this week." }),
        m("emoji", "out", "2026-12-04", "4:27 PM", { text: "😊" }),
        // Dec 5 — thinking sticker day, reassurance
        m("text", "in", "2026-12-05", "9:30 AM", { text: "Hello brother, how do you feel this morning?" }),
        m("sticker", "in", "2026-12-05", "2:15 PM", { stickerId: "fun-think", stickerEmoji: "🤔", stickerBg: "linear-gradient(145deg,#e0c3fc,#8ec5fc)", stickerLabel: "Thinking", text: "🤔" }),
        m("text", "out", "2026-12-05", "2:18 PM", { text: "Don't worry, everything is fine." }),
        m("text", "in", "2026-12-05", "9:40 PM", { text: "Thank you brother, I feel relaxed now. Good night." }),
        // Dec 6 — quick hello day
        m("text", "out", "2026-12-06", "8:55 AM", { text: "Hello brother, how is your day going?" }),
        m("text", "in", "2026-12-06", "9:02 AM", { text: "Good brother. Are you busy?" }),
        m("voice", "out", "2026-12-06", "9:06 AM", { duration: 8, seed: 15 }),
        // Dec 7 — video call day
        m("text", "in", "2026-12-07", "11:15 AM", { text: "Hi brother, can we talk a little today?" }),
        m("text", "out", "2026-12-07", "11:20 AM", { text: "Yes brother, tell me, I'm listening." }),
        m("call", "out", "2026-12-07", "10:02 PM", { callType: "video", callDuration: "5 min 40 sec" }),
        m("text", "in", "2026-12-07", "10:09 PM", { text: "Talking on video felt really nice, brother." }),
        // Dec 8 — quiet check-in
        m("text", "in", "2026-12-08", "9:48 AM", { text: "Hello brother, did you sleep well?" }),
        m("text", "out", "2026-12-08", "12:30 PM", { text: "Yes brother, feeling fresh. Please look into the money matter today." }),
        m("text", "in", "2026-12-08", "8:15 PM", { text: "I'm looking into it brother, I'll send it in a day or two." }),
        // Dec 9 — friend question day
        m("text", "out", "2026-12-09", "9:20 AM", { text: "Hi brother, morning hello to you." }),
        m("text", "in", "2026-12-09", "3:40 PM", { text: "Hello brother, my friend also wants to play." }),
        m("text", "out", "2026-12-09", "3:45 PM", { text: "No problem brother, I'll explain to him too." }),
        m("emoji", "in", "2026-12-09", "3:46 PM", { text: "🙏" }),
        // Dec 10 — voice explanation day
        m("text", "in", "2026-12-10", "10:05 AM", { text: "Hello brother, how are you today?" }),
        m("voice", "out", "2026-12-10", "6:35 PM", { duration: 14, seed: 27 }),
        m("text", "in", "2026-12-10", "6:40 PM", { text: "Understood brother, it's clear now." }),
        m("text", "out", "2026-12-10", "10:12 PM", { text: "Good brother, good night." }),
        // Dec 11 — short hello day
        m("text", "in", "2026-12-11", "8:35 AM", { text: "Hi brother, hello in the morning!" }),
        m("text", "out", "2026-12-11", "8:40 AM", { text: "Hello brother, good morning." }),
        m("text", "in", "2026-12-11", "5:22 PM", { text: "I'm sending the money tomorrow brother, it's ready." }),
        // Dec 12 — heart emoji day
        m("text", "out", "2026-12-12", "9:00 AM", { text: "Hi brother, how are you today?" }),
        m("emoji", "out", "2026-12-12", "9:10 PM", { text: "❤️" }),
        m("text", "in", "2026-12-12", "9:14 PM", { text: "Brother, you stay well too, always." }),
        // Dec 13 — waiting day
        m("text", "in", "2026-12-13", "10:18 AM", { text: "Hello brother, still waiting today." }),
        m("text", "out", "2026-12-13", "10:25 AM", { text: "Be patient brother, it will happen, InshaAllah." }),
        m("voice", "in", "2026-12-13", "7:30 PM", { duration: 10, seed: 22 }),
        // Dec 14 — missed call day
        m("text", "in", "2026-12-14", "9:05 AM", { text: "Hi brother, how are you this morning?" }),
        m("call", "in", "2026-12-14", "8:48 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-14", "8:52 PM", { text: "Sorry brother, I was on another call. I'll call you back." }),
        m("text", "in", "2026-12-14", "8:55 PM", { text: "No problem brother, I'm here." }),
        // Dec 15 — outgoing call day
        m("text", "out", "2026-12-15", "9:30 AM", { text: "Hello brother, today's hello to you." }),
        m("call", "out", "2026-12-15", "9:20 PM", { callType: "outgoing", callDuration: "2 min 5 sec" }),
        m("text", "in", "2026-12-15", "9:24 PM", { text: "Nice talking to you brother." }),
        // Dec 16 — family check-in day
        m("text", "in", "2026-12-16", "8:50 AM", { text: "Hi brother, is everyone in the family well?" }),
        m("text", "out", "2026-12-16", "8:58 AM", { text: "Alhamdulillah everyone is well. How is everyone at your place?" }),
        m("text", "in", "2026-12-16", "6:15 PM", { text: "We're well too brother, thank you for asking." }),
        // Dec 17 — almost ready day
        m("text", "out", "2026-12-17", "9:40 AM", { text: "Hello brother, any news about the money?" }),
        m("text", "in", "2026-12-17", "9:45 AM", { text: "Almost ready brother, I'll send it within two days." }),
        m("emoji", "in", "2026-12-17", "9:46 PM", { text: "😊" }),
        // Dec 18 — promise day
        m("text", "in", "2026-12-18", "9:12 AM", { text: "Hi brother, morning hello." }),
        m("text", "in", "2026-12-18", "7:05 PM", { text: "Brother, I'm sending it this week, InshaAllah." }),
        m("text", "out", "2026-12-18", "7:08 PM", { text: "Okay brother, I'm waiting." }),
        m("text", "in", "2026-12-18", "11:30 PM", { text: "Good night brother, sending it tomorrow." }),
        // Dec 19 — day before payment
        m("text", "out", "2026-12-19", "9:15 AM", { text: "Hello brother, how are you today?" }),
        m("text", "in", "2026-12-19", "9:20 AM", { text: "I'm good brother. I'll send the money tomorrow morning." }),
        m("voice", "out", "2026-12-19", "9:25 AM", { duration: 6, seed: 18 }),
        // Dec 20 — money sent day: morning hi, afternoon payment, thanks
        m("text", "in", "2026-12-20", "9:02 AM", { text: "Hi brother, morning hello. Sending it today." }),
        m("text", "out", "2026-12-20", "9:08 AM", { text: "Hello brother, okay I'm waiting." }),
        m("text", "in", "2026-12-20", "4:32 PM", { text: "Brother, I have sent the money ✅" }),
        m("text", "out", "2026-12-20", "4:35 PM", { text: "Received it brother, thank you. It arrived properly." }),
        m("emoji", "in", "2026-12-20", "4:36 PM", { text: "😊" }),
        m("text", "in", "2026-12-20", "4:38 PM", { text: "Thank you brother, many many thanks to you 🙏" }),
        m("voice", "out", "2026-12-20", "4:40 PM", { duration: 7, seed: 33 }),
        m("text", "in", "2026-12-20", "10:45 PM", { text: "Good night brother, stay well." }),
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
        m("text", "in", "2026-12-19", "9:02 AM", { text: "Assalamu alaikum brother, how are you?" }),
        m("text", "out", "2026-12-19", "9:08 AM", { text: "Wa alaikum assalam, Alhamdulillah I'm good." }),
        m("text", "in", "2026-12-19", "2:20 PM", { text: "Brother, I want to play the game. How do I start?" }),
        m("text", "out", "2026-12-19", "2:25 PM", { text: "Send the money brother and I'll give you the game paper. Don't worry." }),
        m("voice", "in", "2026-12-19", "9:20 PM", { duration: 11, seed: 19 }),
        m("text", "out", "2026-12-19", "9:24 PM", { text: "I heard you brother, we'll talk again tomorrow." }),
        // Dec 20 — morning hello, afternoon missed call, night reply
        m("text", "in", "2026-12-20", "8:45 AM", { text: "Hello brother, how are you this morning?" }),
        m("text", "out", "2026-12-20", "8:50 AM", { text: "Hello brother, I'm good. Tell me." }),
        m("call", "in", "2026-12-20", "8:05 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-20", "8:30 PM", { text: "Brother, I got your message. Please send it by tomorrow." }),
        m("text", "in", "2026-12-20", "8:34 PM", { text: "Okay brother, sending it tomorrow." }),
        // Dec 21 — morning hi, noon sticker, night video call
        m("text", "in", "2026-12-21", "9:10 AM", { text: "Hi brother, how are you today?" }),
        m("text", "out", "2026-12-21", "9:16 AM", { text: "Hello brother, I'm good. Is the money ready?" }),
        m("sticker", "in", "2026-12-21", "1:12 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-12-21", "1:15 PM", { text: "Ready brother, I'll send it tomorrow morning." }),
        m("call", "out", "2026-12-21", "9:44 PM", { callType: "video", callDuration: "4 min 18 sec" }),
        m("text", "in", "2026-12-21", "9:50 PM", { text: "Talking on video felt nice, brother." }),
        // Dec 22 — money + game paper day: morning hi, payment, paper, thanks, night
        m("text", "in", "2026-12-22", "8:30 AM", { text: "Hello brother, morning hello. Sending it today." }),
        m("text", "out", "2026-12-22", "8:36 AM", { text: "Hello brother, okay I'm waiting." }),
        m("text", "in", "2026-12-22", "11:26 AM", { text: "Brother, I have sent the money. Please check if you received it?" }),
        m("text", "out", "2026-12-22", "11:30 AM", { text: "Yes brother, I received it, thank you. Sending your game paper now." }),
        m("image", "out", "2026-12-22", "11:31 AM", { image: "/wahid-game-paper.jpg", caption: "Your game paper 🎮" }),
        m("emoji", "in", "2026-12-22", "11:33 AM", { text: "🙏" }),
        m("text", "in", "2026-12-22", "11:34 AM", { text: "Got it brother, thank you. Playing now." }),
        m("voice", "out", "2026-12-22", "11:36 AM", { duration: 6, seed: 8 }),
        m("text", "in", "2026-12-22", "5:15 PM", { text: "Brother, the game is on. Playing exactly as you said." }),
        m("call", "in", "2026-12-22", "9:15 PM", { callType: "blocked", callDuration: "Blocked from calling" }),
        m("text", "out", "2026-12-22", "9:20 PM", { text: "Best wishes brother, play well 🎮" }),
        m("text", "in", "2026-12-22", "10:58 PM", { text: "Thank you brother, good night." }),
      ],
    },
    // "Ismail" — separate protected conversation (like Samim/Wahid).
    // Expatriate brother in Saudi Arabia messaging the Thai Madam profile;
    // he calls her Sister/Madam. From Nov 1 he asked every day for a free
    // game and was refused. Madam explains VIP number is never below 1200
    // riyal, offers him 50% discount (600), then after many days waives
    // another 200 riyal: give 400 riyal only. Dec 14 he sent the 400;
    // Dec 16 he received the VIP game paper
    // (image) and won 100%. Rich mix: text, voice, stickers, emoji,
    // missed / canceled (cut) / unanswered / incoming / outgoing /
    // video calls, payment and the VIP paper photo.
    {
      id: uid(),
      name: "Ismail",
      relation: "",
      statusText: "Last seen 10:58 PM",
      lastSeen: "Last seen 10:58 PM",
      verified: true,
      avatar: "/avatars/av26.png",
      protected: true,
      messages: [
        // Nov 1 — first day in Saudi: salam + first free-game request
        m("text", "in", "2026-11-01", "9:02 AM", { text: "Assalamu alaikum Sister, how are you?" }),
        m("text", "out", "2026-11-01", "9:07 AM", { text: "Wa alaikum assalam Ismail, I'm good. How are you?" }),
        m("text", "in", "2026-11-01", "9:10 AM", { text: "Sister, please give me today's game for free." }),
        m("text", "out", "2026-11-01", "9:14 AM", { text: "No Ismail, game is never free. VIP number starts from 1200 riyal, I never go below that." }),
        m("emoji", "in", "2026-11-01", "9:16 AM", { text: "🙏" }),
        // Nov 2 — asks again, refused again
        m("text", "in", "2026-11-02", "8:45 AM", { text: "Hello Sister, morning hello. Madam please, today's game free?" }),
        m("text", "out", "2026-11-02", "8:52 AM", { text: "Hello Ismail, I told you, no payment no game." }),
        m("voice", "in", "2026-11-02", "8:58 AM", { duration: 9, seed: 12 }),
        m("text", "out", "2026-11-02", "9:02 AM", { text: "I heard you Ismail. Please do not ask for free again." }),
        // Nov 3 — pleading sticker day
        m("text", "in", "2026-11-03", "9:20 AM", { text: "Hi Sister, how are you today?" }),
        m("sticker", "in", "2026-11-03", "9:24 AM", { stickerId: "wish-pray", stickerEmoji: "🙏", stickerBg: "linear-gradient(145deg,#ffe29f,#ffa751)", stickerLabel: "Pray", text: "🙏" }),
        m("text", "in", "2026-11-03", "9:25 AM", { text: "Madam please, just today give it free. I will pay next time." }),
        m("text", "out", "2026-11-03", "9:30 AM", { text: "Sorry Ismail, I cannot. 1200 riyal is my minimum, rules are rules." }),
        // Nov 4 — missed call while asking again
        m("text", "in", "2026-11-04", "10:05 AM", { text: "Hello Sister, are you there?" }),
        m("call", "in", "2026-11-04", "8:40 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-04", "8:48 PM", { text: "Sorry Ismail, I was busy. And still no free game." }),
        m("text", "in", "2026-11-04", "8:52 PM", { text: "Okay Sister, but please think once." }),
        // Nov 5 — asking again, refused again
        m("text", "in", "2026-11-05", "9:12 AM", { text: "Hi Sister, morning hello. Today's game free?" }),
        m("text", "out", "2026-11-05", "9:18 AM", { text: "Hello Ismail, no. First send money, then VIP paper." }),
        m("emoji", "in", "2026-11-05", "9:20 AM", { text: "😢" }),
        m("text", "out", "2026-11-05", "9:22 AM", { text: "Do not be sad Ismail. When you pay, you will play." }),
        // Nov 6 — friend got free, why not me
        m("text", "in", "2026-11-06", "11:00 AM", { text: "Sister, my friend got the game free yesterday. Why not me?" }),
        m("text", "out", "2026-11-06", "11:08 AM", { text: "That was his matter Ismail. For you, payment first." }),
        m("voice", "out", "2026-11-06", "11:15 AM", { duration: 11, seed: 19 }),
        // Nov 7 — cut call day
        m("text", "in", "2026-11-07", "9:30 AM", { text: "Hello Sister, please pick up, I want to talk about the game." }),
        m("call", "out", "2026-11-07", "9:32 PM", { callType: "canceled", callDuration: "Tap to call again" }),
        m("text", "in", "2026-11-07", "9:35 PM", { text: "Sister, you cut the call? Madam please listen once." }),
        m("text", "out", "2026-11-07", "9:40 PM", { text: "Sorry Ismail, I was in a meeting. Message me here." }),
        // Nov 8 — daily request again
        m("text", "in", "2026-11-08", "8:50 AM", { text: "Hi Sister, how are you? Game free today?" }),
        m("text", "out", "2026-11-08", "8:57 AM", { text: "I'm good Ismail. No free. Send money and play." }),
        m("sticker", "in", "2026-11-08", "9:00 AM", { stickerId: "fun-cry", stickerEmoji: "😭", stickerBg: "linear-gradient(145deg,#89f7fe,#66a6ff)", stickerLabel: "Sad", text: "😭" }),
        // Nov 9 — unanswered call day
        m("text", "in", "2026-11-09", "9:15 AM", { text: "Hello Sister, I called you, please answer." }),
        m("call", "in", "2026-11-09", "9:18 PM", { callType: "unanswered", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-09", "9:45 PM", { text: "Sorry Ismail, I was working. Tell me in message." }),
        m("text", "in", "2026-11-09", "9:50 PM", { text: "Madam please Sister, give the game free today only." }),
        m("text", "out", "2026-11-09", "9:55 PM", { text: "No Ismail, not today also. Payment first." }),
        // Nov 10 — pleading again
        m("text", "in", "2026-11-10", "10:02 AM", { text: "Hi Sister, please Sister, one free game." }),
        m("text", "out", "2026-11-10", "10:10 AM", { text: "Ismail, I cannot. Everyone pays here." }),
        m("voice", "in", "2026-11-10", "10:16 AM", { duration: 13, seed: 27 }),
        m("text", "out", "2026-11-10", "10:20 AM", { text: "I heard you. Save money and send it, then VIP paper is yours." }),
        // Nov 11 — thinking sticker, asks rate
        m("text", "in", "2026-11-11", "9:40 AM", { text: "Hello Sister, okay tell me the price then." }),
        m("sticker", "in", "2026-11-11", "9:44 AM", { stickerId: "fun-think", stickerEmoji: "🤔", stickerBg: "linear-gradient(145deg,#e0c3fc,#8ec5fc)", stickerLabel: "Thinking", text: "🤔" }),
        m("text", "out", "2026-11-11", "9:50 AM", { text: "Listen Ismail, VIP number is 1200 riyal. For you I will give 50% discount, only 600 riyal." }),
        m("text", "in", "2026-11-11", "9:55 AM", { text: "Sister, still give free? I have no money now." }),
        m("text", "out", "2026-11-11", "10:00 AM", { text: "No Ismail. 600 is already half price. When you have money, send it, I will wait." }),
        // Nov 12 — incoming call, explains properly
        m("text", "in", "2026-11-12", "9:05 AM", { text: "Hi Sister, morning hello." }),
        m("call", "in", "2026-11-12", "9:20 PM", { callType: "incoming", callDuration: "3 min 42 sec" }),
        m("text", "out", "2026-11-12", "9:26 PM", { text: "Nice talking Ismail. Remember, 600 riyal discount is special for you." }),
        m("emoji", "in", "2026-11-12", "9:28 PM", { text: "🙏" }),
        // Nov 13 — asks free again, cut call
        m("text", "in", "2026-11-13", "8:35 AM", { text: "Hello Sister, free game today please?" }),
        m("call", "out", "2026-11-13", "8:40 PM", { callType: "canceled", callDuration: "Tap to call again" }),
        m("text", "out", "2026-11-13", "8:45 PM", { text: "No Ismail, not free. I cut the call because I am busy." }),
        m("text", "in", "2026-11-13", "8:50 PM", { text: "Okay Sister, sorry. I understand now." }),
        // Nov 14 — missed call + message
        m("text", "in", "2026-11-14", "9:18 AM", { text: "Hi Sister, are you angry with me?" }),
        m("call", "in", "2026-11-14", "8:15 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-14", "8:22 PM", { text: "Not angry Ismail. I just cannot give free game." }),
        m("text", "in", "2026-11-14", "8:26 PM", { text: "I will save money Sister. Please wait for me." }),
        // Nov 15 — thumbs up, promise
        m("text", "out", "2026-11-15", "9:00 AM", { text: "Hello Ismail, how are you today?" }),
        m("sticker", "in", "2026-11-15", "9:06 AM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-11-15", "9:08 AM", { text: "Good Sister. I am saving money, will send soon." }),
        m("text", "out", "2026-11-15", "9:12 AM", { text: "Good Ismail, send it when ready. VIP paper will be yours." }),
        // Nov 16 — unanswered call, still asking
        m("text", "in", "2026-11-16", "10:10 AM", { text: "Hi Sister, please one free game today." }),
        m("call", "in", "2026-11-16", "10:14 PM", { callType: "unanswered", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-16", "10:30 PM", { text: "Sorry Ismail, missed your call. Still no free game." }),
        // Nov 17 — video call day, refused on video also
        m("text", "in", "2026-11-17", "11:20 AM", { text: "Hello Sister, can we talk on video today?" }),
        m("call", "out", "2026-11-17", "9:44 PM", { callType: "video", callDuration: "4 min 18 sec" }),
        m("text", "in", "2026-11-17", "9:50 PM", { text: "Talking on video was nice Sister. Still free game?" }),
        m("text", "out", "2026-11-17", "9:54 PM", { text: "Nice talking Ismail. On video also same answer, 600 riyal, no free." }),
        // Nov 18 — sad emoji, refused
        m("text", "in", "2026-11-18", "9:02 AM", { text: "Hi Sister, morning hello." }),
        m("emoji", "in", "2026-11-18", "9:10 AM", { text: "😢" }),
        m("text", "in", "2026-11-18", "9:12 AM", { text: "Madam please Sister, free only today." }),
        m("text", "out", "2026-11-18", "9:18 AM", { text: "No Ismail, please understand. 1200 is minimum, 600 is already discount for you." }),
        // Nov 19 — outgoing call, explains money first
        m("text", "out", "2026-11-19", "9:25 AM", { text: "Hello Ismail, how are you?" }),
        m("call", "out", "2026-11-19", "9:30 PM", { callType: "outgoing", callDuration: "2 min 5 sec" }),
        m("text", "in", "2026-11-19", "9:36 PM", { text: "I understood Sister, money first. I am trying." }),
        // Nov 20 — asks again, refused
        m("text", "in", "2026-11-20", "8:48 AM", { text: "Hello Sister, how are you? Free game?" }),
        m("text", "out", "2026-11-20", "8:55 AM", { text: "I'm good Ismail. No free. Money first, always." }),
        m("voice", "in", "2026-11-20", "9:02 AM", { duration: 8, seed: 15 }),
        // Nov 21 — blocked? no, missed call + sorry
        m("text", "in", "2026-11-21", "9:35 AM", { text: "Hi Sister, sorry for asking again and again." }),
        m("call", "in", "2026-11-21", "8:30 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-21", "8:38 PM", { text: "No problem Ismail. Just remember, game after payment." }),
        m("text", "in", "2026-11-21", "8:42 PM", { text: "Okay Sister, I will send money soon." }),
        // Nov 22 — praying sticker
        m("text", "out", "2026-11-22", "9:10 AM", { text: "Hi Ismail, morning hello to you." }),
        m("sticker", "in", "2026-11-22", "9:16 AM", { stickerId: "wish-pray", stickerEmoji: "🙏", stickerBg: "linear-gradient(145deg,#ffe29f,#ffa751)", stickerLabel: "Pray", text: "🙏" }),
        m("text", "in", "2026-11-22", "9:18 AM", { text: "Please Sister, pray for me, I will send money this month." }),
        m("text", "out", "2026-11-22", "9:22 AM", { text: "InshaAllah Ismail, I am waiting for your money." }),
        // Nov 23 — cut call again
        m("text", "in", "2026-11-23", "10:00 AM", { text: "Hello Sister, are you free to talk?" }),
        m("call", "out", "2026-11-23", "10:05 PM", { callType: "canceled", callDuration: "Tap to call again" }),
        m("text", "in", "2026-11-23", "10:10 PM", { text: "Sister, you cut again. Sorry, I will message only." }),
        m("text", "out", "2026-11-23", "10:14 PM", { text: "Sorry Ismail, I was busy. Message is fine." }),
        // Nov 24 — daily free request
        m("text", "in", "2026-11-24", "9:08 AM", { text: "Hi Sister, today free game please?" }),
        m("text", "out", "2026-11-24", "9:15 AM", { text: "No Ismail, same answer. Payment first." }),
        m("emoji", "in", "2026-11-24", "9:17 AM", { text: "😭" }),
        // Nov 25 — voice explanation
        m("text", "out", "2026-11-25", "9:20 AM", { text: "Hello Ismail, let me explain clearly." }),
        m("voice", "out", "2026-11-25", "6:35 PM", { duration: 16, seed: 33 }),
        m("text", "in", "2026-11-25", "6:42 PM", { text: "Understood Sister, thank you for explaining." }),
        m("text", "out", "2026-11-25", "10:05 PM", { text: "Good Ismail, good night." }),
        // Nov 26 — unanswered call
        m("text", "in", "2026-11-26", "8:55 AM", { text: "Hello Sister, I called, please pick up." }),
        m("call", "in", "2026-11-26", "9:00 PM", { callType: "unanswered", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-26", "9:20 PM", { text: "Sorry Ismail, I was outside. Save 600 riyal and send it." }),
        m("text", "in", "2026-11-26", "9:26 PM", { text: "Okay Sister, I am saving money now." }),
        // Nov 27 — heart emoji, still no free
        m("text", "out", "2026-11-27", "9:00 AM", { text: "Hi Ismail, how are you today?" }),
        m("emoji", "out", "2026-11-27", "9:08 PM", { text: "❤️" }),
        m("text", "in", "2026-11-27", "9:12 PM", { text: "Good Sister. Please free game only once?" }),
        m("text", "out", "2026-11-27", "9:16 PM", { text: "No Ismail, not once also. Money first." }),
        // Nov 28 — missed call day
        m("text", "in", "2026-11-28", "9:45 AM", { text: "Hello Sister, morning hello." }),
        m("call", "in", "2026-11-28", "8:48 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-11-28", "8:55 PM", { text: "Sorry Ismail, missed call. Tell me in message." }),
        m("text", "in", "2026-11-28", "9:00 PM", { text: "Sister, I will send money in December, InshaAllah." }),
        // Nov 29 — thumbs up promise
        m("text", "in", "2026-11-29", "10:05 AM", { text: "Hi Sister, I am collecting money now." }),
        m("sticker", "in", "2026-11-29", "10:10 AM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "out", "2026-11-29", "10:14 AM", { text: "Good Ismail, send it when ready." }),
        // Nov 30 — last November day, still asking
        m("text", "in", "2026-11-30", "9:12 AM", { text: "Hello Sister, November ending, free game please?" }),
        m("text", "out", "2026-11-30", "9:20 AM", { text: "No Ismail. December also same rule, payment first." }),
        m("text", "in", "2026-11-30", "10:15 PM", { text: "Okay Sister, good night. I will try in December." }),
        // Dec 1 — December starts, asks again
        m("text", "in", "2026-12-01", "9:02 AM", { text: "Hi Sister, December hello. Money almost ready." }),
        m("text", "out", "2026-12-01", "9:08 AM", { text: "Hello Ismail, good. Send money, get VIP paper." }),
        m("emoji", "in", "2026-12-01", "9:12 AM", { text: "😊" }),
        // Dec 2 — cut call
        m("text", "in", "2026-12-02", "9:25 AM", { text: "Hello Sister, can you talk now?" }),
        m("call", "out", "2026-12-02", "9:28 PM", { callType: "canceled", callDuration: "Tap to call again" }),
        m("text", "out", "2026-12-02", "9:35 PM", { text: "Sorry Ismail, busy now. Message here please." }),
        m("text", "in", "2026-12-02", "9:40 PM", { text: "Okay Sister. Money sending this week." }),
        // Dec 3 — missed call
        m("text", "in", "2026-12-03", "8:50 AM", { text: "Hi Sister, how are you today?" }),
        m("call", "in", "2026-12-03", "8:05 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-03", "8:30 PM", { text: "Sorry Ismail, missed your call. Money ready?" }),
        m("text", "in", "2026-12-03", "8:36 PM", { text: "Almost Sister, few days more." }),
        // Dec 4 — asks free one last time before payment week
        m("text", "in", "2026-12-04", "9:18 AM", { text: "Hello Sister, please free game today, last time asking." }),
        m("text", "out", "2026-12-04", "9:25 AM", { text: "No Ismail, last time also no. You are sending money soon, wait." }),
        m("voice", "in", "2026-12-04", "9:30 AM", { duration: 7, seed: 22 }),
        // Dec 5 — thinking sticker, rate question
        m("text", "in", "2026-12-05", "9:40 AM", { text: "Hi Sister, what is today's rate? 600 riyal final?" }),
        m("sticker", "in", "2026-12-05", "9:45 AM", { stickerId: "fun-think", stickerEmoji: "🤔", stickerBg: "linear-gradient(145deg,#e0c3fc,#8ec5fc)", stickerLabel: "Thinking", text: "🤔" }),
        m("text", "out", "2026-12-05", "9:52 AM", { text: "Yes Ismail, 600 riyal for you. Send today if you can." }),
        // Dec 6 — incoming call
        m("text", "out", "2026-12-06", "9:05 AM", { text: "Hello Ismail, morning hello." }),
        m("call", "in", "2026-12-06", "9:12 PM", { callType: "incoming", callDuration: "2 min 48 sec" }),
        m("text", "in", "2026-12-06", "9:18 PM", { text: "Talking was nice Sister. Money soon, InshaAllah." }),
        // Dec 7 — unanswered call
        m("text", "in", "2026-12-07", "9:22 AM", { text: "Hi Sister, please answer my call." }),
        m("call", "in", "2026-12-07", "9:26 PM", { callType: "unanswered", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-07", "9:40 PM", { text: "Sorry Ismail, was busy. Money ready?" }),
        m("text", "in", "2026-12-07", "9:46 PM", { text: "Ready almost Sister, sending this week." }),
        // Dec 8 — video call
        m("text", "in", "2026-12-08", "11:15 AM", { text: "Hello Sister, video call today?" }),
        m("call", "out", "2026-12-08", "10:02 PM", { callType: "video", callDuration: "5 min 40 sec" }),
        m("text", "in", "2026-12-08", "10:09 PM", { text: "Video talk was very nice Sister." }),
        m("text", "out", "2026-12-08", "10:12 PM", { text: "Nice talking Ismail. Send money, VIP paper is waiting." }),
        // Dec 9 — cut call
        m("text", "in", "2026-12-09", "9:30 AM", { text: "Hi Sister, morning hello." }),
        m("call", "out", "2026-12-09", "9:34 PM", { callType: "canceled", callDuration: "Tap to call again" }),
        m("text", "in", "2026-12-09", "9:40 PM", { text: "Sister, call cut again. No problem, I will send money." }),
        // Dec 10 — voice promise
        m("text", "out", "2026-12-10", "9:15 AM", { text: "Hello Ismail, how is money?" }),
        m("voice", "in", "2026-12-10", "6:35 PM", { duration: 12, seed: 41 }),
        m("text", "out", "2026-12-10", "6:42 PM", { text: "I heard Ismail. Good, send it soon." }),
        // Dec 11 — missed call
        m("text", "in", "2026-12-11", "8:35 AM", { text: "Hi Sister, hello in the morning!" }),
        m("call", "in", "2026-12-11", "8:48 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-11", "8:55 PM", { text: "Sorry Ismail. Tomorrow money?" }),
        m("text", "in", "2026-12-11", "9:00 PM", { text: "Yes Sister, very soon." }),
        // Dec 12 — praying sticker, promise day
        m("text", "in", "2026-12-12", "9:10 AM", { text: "Hello Sister, I will send money tomorrow, InshaAllah." }),
        m("sticker", "in", "2026-12-12", "9:16 AM", { stickerId: "wish-pray", stickerEmoji: "🙏", stickerBg: "linear-gradient(145deg,#ffe29f,#ffa751)", stickerLabel: "Pray", text: "🙏" }),
        m("text", "out", "2026-12-12", "9:20 AM", { text: "Okay Ismail, I am waiting. VIP paper ready for you." }),
        // Dec 13 — day before payment, outgoing call
        m("text", "out", "2026-12-13", "9:18 AM", { text: "Ismail, listen. You messaged me every day for so long. For you I waive another 200 riyal. Give 400 riyal only." }),
        m("call", "out", "2026-12-13", "9:24 PM", { callType: "outgoing", callDuration: "1 min 56 sec" }),
        m("text", "in", "2026-12-13", "9:30 PM", { text: "Thank you Sister, thank you so much! 400 riyal, okay!" }),
        // Dec 14 — MONEY SENT day
        m("text", "in", "2026-12-14", "9:02 AM", { text: "Assalamu alaikum Sister, sending 400 riyal today." }),
        m("text", "out", "2026-12-14", "9:08 AM", { text: "Wa alaikum assalam Ismail, okay I am waiting." }),
        m("text", "in", "2026-12-14", "4:32 PM", { text: "Sister, I have sent the 400 riyal ✅" }),
        m("text", "out", "2026-12-14", "4:35 PM", { text: "Received it Ismail, thank you. It arrived properly." }),
        m("emoji", "in", "2026-12-14", "4:36 PM", { text: "😊" }),
        m("text", "in", "2026-12-14", "4:38 PM", { text: "Thank you Sister, many many thanks to you 🙏" }),
        m("text", "out", "2026-12-14", "4:42 PM", { text: "Welcome Ismail. I will send your VIP paper on Dec 16." }),
        m("text", "in", "2026-12-14", "10:45 PM", { text: "Okay Sister, good night. Waiting for Dec 16." }),
        // Dec 15 — waiting day, incoming call
        m("text", "in", "2026-12-15", "9:05 AM", { text: "Hi Sister, tomorrow VIP paper, right?" }),
        m("call", "in", "2026-12-15", "9:10 PM", { callType: "incoming", callDuration: "2 min 20 sec" }),
        m("text", "out", "2026-12-15", "9:16 PM", { text: "Yes Ismail, tomorrow. Be patient, paper is ready." }),
        m("text", "in", "2026-12-15", "9:20 PM", { text: "Okay Sister, thank you so much." }),
        // Dec 16 — VIP PAPER + 100% WIN day
        m("text", "in", "2026-12-16", "9:02 AM", { text: "Hello Sister, morning hello. Today VIP paper?" }),
        m("text", "out", "2026-12-16", "9:08 AM", { text: "Yes Ismail, sending now. Check your paper carefully." }),
        m("image", "out", "2026-12-16", "9:10 AM", { image: "/ismail-vip-paper.jpg", caption: "Your VIP game paper ⭐" }),
        m("text", "out", "2026-12-16", "9:12 AM", { text: "This is VIP paper Ismail, not normal game. Play carefully." }),
        m("emoji", "in", "2026-12-16", "9:15 AM", { text: "🙏" }),
        m("text", "in", "2026-12-16", "9:18 AM", { text: "Sister, I played. 100% win! Alhamdulillah!" }),
        m("text", "out", "2026-12-16", "9:22 AM", { text: "MashaAllah Ismail, congratulations! 100% win, I told you VIP paper works." }),
        m("sticker", "in", "2026-12-16", "9:25 AM", { stickerId: "wish-party", stickerEmoji: "🎉", stickerBg: "linear-gradient(145deg,#89f7fe,#66a6ff)", stickerLabel: "Party", text: "🎉" }),
        m("voice", "out", "2026-12-16", "9:30 AM", { duration: 8, seed: 26 }),
        m("text", "in", "2026-12-16", "5:15 PM", { text: "Sister, thank you so much. VIP paper is real gold!" }),
        m("text", "out", "2026-12-16", "9:20 PM", { text: "Best wishes Ismail, play well and stay well 🎮" }),
        m("text", "in", "2026-12-16", "10:58 PM", { text: "Thank you Sister, good night. See you tomorrow!" }),
      ],
    },
    // "Ummeda" — a SEPARATE conversation from Ummeda Sailoo (below).
    // Full conversation Dec 3–26 (same long history as Ummeda Sailoo,
    // kept under this separate name), ending with the Dec 26 night
    // game-paper chat from the screenshot (10:33–10:35 PM).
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
        // Full history Dec 3–26 (same long conversation as Ummeda Sailoo's
        // seed, kept separate under the name "Ummeda" so this chat shows
        // the complete conversation, not only Dec 26).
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
        // Dec 26 night game-paper chat (from screenshot, kept at the end)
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
    // DEMO sample conversations (seed v8) — plain short English chats,
    // audio/video calls, missed calls, emoji and stickers only. No money,
    // win, commission or account talk. Dates Dec 2–17, 2026; timestamps
    // render year-less via fmtDateTime (e.g. "Dec 2 · 10:05 AM").
    {
      id: uid(),
      name: "DEMO · Arif",
      relation: "",
      statusText: "Last seen 4:01 PM",
      lastSeen: "Last seen 4:01 PM",
      avatar: "/avatars/av00.png",
      pinned: true,
      messages: [
        m("text", "in", "2026-12-02", "10:05 AM", { text: "Hi" }),
        m("emoji", "in", "2026-12-02", "10:05 AM", { text: "👋" }),
        m("text", "out", "2026-12-02", "10:06 AM", { text: "Hello" }),
        m("text", "out", "2026-12-03", "8:40 AM", { text: "Good morning" }),
        m("text", "in", "2026-12-03", "8:42 AM", { text: "Morning" }),
        m("emoji", "out", "2026-12-03", "8:43 AM", { text: "☀️" }),
        m("text", "in", "2026-12-04", "9:00 AM", { text: "Hi bro" }),
        m("emoji", "in", "2026-12-04", "9:01 AM", { text: "😊" }),
        m("call", "in", "2026-12-04", "7:30 PM", { callType: "incoming", callDuration: "1 min 20 sec" }),
        m("sticker", "in", "2026-12-04", "7:32 PM", { stickerId: "wish-party", stickerEmoji: "🎉", stickerBg: "linear-gradient(145deg,#89f7fe,#66a6ff)", stickerLabel: "Party", text: "🎉" }),
        m("call", "in", "2026-12-05", "9:02 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-05", "9:05 PM", { text: "Hi" }),
        m("text", "in", "2026-12-05", "9:06 PM", { text: "Hello bro" }),
        m("emoji", "in", "2026-12-05", "9:07 PM", { text: "😄" }),
        m("text", "in", "2026-12-06", "9:05 AM", { text: "Hi bro" }),
        m("voice", "out", "2026-12-06", "9:10 AM", { duration: 6, seed: 14 }),
        m("text", "in", "2026-12-06", "9:15 PM", { text: "Ok" }),
        m("call", "out", "2026-12-07", "10:15 PM", { callType: "video", callDuration: "3 min 10 sec" }),
        m("sticker", "out", "2026-12-07", "10:18 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-12-08", "9:00 AM", { text: "Hi" }),
        m("emoji", "in", "2026-12-08", "9:01 AM", { text: "🙂" }),
        m("text", "in", "2026-12-09", "6:45 PM", { text: "Ok" }),
        m("text", "in", "2026-12-10", "8:35 AM", { text: "Hello bro" }),
        m("image", "in", "2026-12-10", "8:36 AM", { image: "/demo-photo.svg", caption: "DEMO photo" }),
        m("text", "out", "2026-12-10", "8:40 AM", { text: "Ok" }),
        m("text", "out", "2026-12-11", "11:20 AM", { text: "Hello" }),
        m("call", "in", "2026-12-12", "8:30 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "in", "2026-12-13", "9:02 AM", { text: "Hi bro" }),
        m("voice", "in", "2026-12-13", "9:05 AM", { duration: 7, seed: 21 }),
        m("call", "out", "2026-12-13", "4:00 PM", { callType: "outgoing", callDuration: "2 min 5 sec" }),
        m("text", "out", "2026-12-14", "8:55 AM", { text: "Hello" }),
        m("emoji", "in", "2026-12-14", "9:05 AM", { text: "😊" }),
        m("sticker", "in", "2026-12-14", "9:06 AM", { stickerId: "fun-grin", stickerEmoji: "😆", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Grin", text: "😆" }),
        m("text", "out", "2026-12-15", "9:12 AM", { text: "Hi" }),
        m("emoji", "out", "2026-12-15", "9:13 AM", { text: "👋" }),
        m("sticker", "in", "2026-12-16", "8:20 PM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-12-17", "4:00 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-17", "4:00 PM", { text: "😄" }),
        m("text", "out", "2026-12-17", "4:01 PM", { text: "Ok bye" }),
        m("emoji", "out", "2026-12-17", "4:01 PM", { text: "👋" }),
      ],
    },
    {
      id: uid(),
      name: "DEMO · Rahul",
      relation: "",
      statusText: "Last seen 4:06 PM",
      lastSeen: "Last seen 4:06 PM",
      avatar: "/avatars/av05.png",
      pinned: true,
      messages: [
        m("text", "in", "2026-12-02", "11:10 AM", { text: "Hi" }),
        m("emoji", "in", "2026-12-02", "11:10 AM", { text: "😊" }),
        m("text", "out", "2026-12-02", "11:11 AM", { text: "Hello" }),
        m("call", "in", "2026-12-03", "9:15 AM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "in", "2026-12-03", "9:18 AM", { text: "Hi bro" }),
        m("sticker", "in", "2026-12-03", "9:19 AM", { stickerId: "fun-grin", stickerEmoji: "😆", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Grin", text: "😆" }),
        m("text", "out", "2026-12-04", "8:20 AM", { text: "Morning" }),
        m("text", "in", "2026-12-04", "8:21 AM", { text: "Morning" }),
        m("emoji", "in", "2026-12-04", "8:22 AM", { text: "☀️" }),
        m("text", "in", "2026-12-05", "9:12 AM", { text: "Hi bro" }),
        m("voice", "out", "2026-12-05", "9:15 AM", { duration: 5, seed: 18 }),
        m("call", "in", "2026-12-06", "10:05 PM", { callType: "video", callDuration: "2 min 40 sec" }),
        m("emoji", "out", "2026-12-06", "10:08 PM", { text: "😄" }),
        m("text", "in", "2026-12-07", "9:30 AM", { text: "Hello" }),
        m("sticker", "in", "2026-12-07", "9:31 AM", { stickerId: "wish-pray", stickerEmoji: "🙏", stickerBg: "linear-gradient(145deg,#ffe29f,#ffa751)", stickerLabel: "Pray", text: "🙏" }),
        m("text", "out", "2026-12-08", "8:50 AM", { text: "Hi" }),
        m("emoji", "in", "2026-12-08", "8:51 AM", { text: "🙂" }),
        m("text", "in", "2026-12-11", "9:05 AM", { text: "Hello bro" }),
        m("image", "in", "2026-12-11", "9:06 AM", { image: "/demo-photo.svg", caption: "DEMO photo" }),
        m("text", "out", "2026-12-11", "9:10 AM", { text: "Ok" }),
        m("text", "out", "2026-12-09", "7:12 PM", { text: "Hi" }),
        m("text", "in", "2026-12-09", "7:13 PM", { text: "Ok" }),
        m("emoji", "in", "2026-12-09", "7:14 PM", { text: "👍" }),
        m("call", "out", "2026-12-10", "5:45 PM", { callType: "outgoing", callDuration: "1 min 50 sec" }),
        m("call", "in", "2026-12-12", "10:02 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-13", "10:05 PM", { text: "Hello bro" }),
        m("emoji", "in", "2026-12-14", "9:00 AM", { text: "👋" }),
        m("sticker", "in", "2026-12-14", "9:01 AM", { stickerId: "wish-party", stickerEmoji: "🎉", stickerBg: "linear-gradient(145deg,#89f7fe,#66a6ff)", stickerLabel: "Party", text: "🎉" }),
        m("text", "in", "2026-12-15", "9:20 AM", { text: "Hi bro" }),
        m("voice", "in", "2026-12-15", "9:24 AM", { duration: 8, seed: 24 }),
        m("text", "in", "2026-12-16", "8:15 PM", { text: "Good evening" }),
        m("emoji", "in", "2026-12-16", "8:16 PM", { text: "🌆" }),
        m("text", "out", "2026-12-17", "4:05 PM", { text: "Hi" }),
        m("text", "in", "2026-12-17", "4:06 PM", { text: "Bye" }),
        m("emoji", "out", "2026-12-17", "4:07 PM", { text: "👋" }),
      ],
    },
    {
      id: uid(),
      name: "DEMO · Suman",
      relation: "",
      statusText: "Last seen 4:11 PM",
      lastSeen: "Last seen 4:11 PM",
      avatar: "/avatars/av11.png",
      pinned: true,
      messages: [
        m("text", "in", "2026-12-02", "12:20 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-02", "12:20 PM", { text: "👋" }),
        m("text", "out", "2026-12-02", "12:21 PM", { text: "Hi" }),
        m("text", "in", "2026-12-03", "7:45 PM", { text: "Hi bro" }),
        m("text", "out", "2026-12-03", "7:46 PM", { text: "Hello" }),
        m("sticker", "in", "2026-12-03", "7:47 PM", { stickerId: "fun-grin", stickerEmoji: "😆", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Grin", text: "😆" }),
        m("text", "in", "2026-12-04", "9:18 AM", { text: "Hi bro" }),
        m("emoji", "in", "2026-12-04", "9:19 AM", { text: "😊" }),
        m("call", "in", "2026-12-05", "9:10 AM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-05", "9:12 AM", { text: "Hi" }),
        m("emoji", "out", "2026-12-05", "9:13 AM", { text: "🙂" }),
        m("call", "out", "2026-12-06", "6:30 PM", { callType: "outgoing", callDuration: "2 min 15 sec" }),
        m("text", "in", "2026-12-07", "8:55 AM", { text: "Hello bro" }),
        m("voice", "out", "2026-12-07", "9:00 AM", { duration: 6, seed: 16 }),
        m("call", "in", "2026-12-08", "10:18 PM", { callType: "video", callDuration: "4 min 5 sec" }),
        m("emoji", "in", "2026-12-08", "10:21 PM", { text: "😄" }),
        m("text", "in", "2026-12-09", "8:40 AM", { text: "Morning" }),
        m("sticker", "in", "2026-12-09", "8:41 AM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-12-10", "9:02 AM", { text: "Hi bro" }),
        m("image", "in", "2026-12-10", "9:03 AM", { image: "/demo-photo.svg", caption: "DEMO photo" }),
        m("text", "out", "2026-12-10", "9:08 AM", { text: "Ok" }),
        m("text", "out", "2026-12-11", "9:22 PM", { text: "Ok" }),
        m("emoji", "out", "2026-12-11", "9:23 PM", { text: "👌" }),
        m("text", "in", "2026-12-12", "7:50 PM", { text: "Hi" }),
        m("call", "in", "2026-12-13", "11:30 AM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "out", "2026-12-14", "6:00 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-14", "6:01 PM", { text: "😊" }),
        m("emoji", "in", "2026-12-15", "10:10 PM", { text: "🌙" }),
        m("sticker", "in", "2026-12-15", "10:11 PM", { stickerId: "wish-moon", stickerEmoji: "🌙", stickerBg: "linear-gradient(145deg,#a1c4fd,#e0c3fc)", stickerLabel: "Moon", text: "🌙" }),
        m("text", "in", "2026-12-16", "9:10 AM", { text: "Hi bro" }),
        m("emoji", "in", "2026-12-16", "9:11 AM", { text: "😄" }),
        m("text", "out", "2026-12-17", "4:10 PM", { text: "Hello bro" }),
        m("text", "in", "2026-12-17", "4:11 PM", { text: "Bye bro" }),
        m("emoji", "in", "2026-12-17", "4:11 PM", { text: "👋" }),
      ],
    },
    // DEMO · Smile (seed v11) — same short daily rhythm as the other
    // DEMO chats: tiny English messages, calls/missed calls, voice
    // notes, emoji, stickers and one generic DEMO-marked photo.
    {
      id: uid(),
      name: "DEMO · Smile",
      relation: "",
      statusText: "Last seen 4:16 PM",
      lastSeen: "Last seen 4:16 PM",
      avatar: "/avatars/av02.png",
      pinned: true,
      messages: [
        m("text", "in", "2026-12-02", "1:05 PM", { text: "Hi" }),
        m("emoji", "in", "2026-12-02", "1:05 PM", { text: "😊" }),
        m("text", "out", "2026-12-02", "1:06 PM", { text: "Hello" }),
        m("text", "in", "2026-12-03", "8:15 AM", { text: "Good morning" }),
        m("emoji", "out", "2026-12-03", "8:16 AM", { text: "☀️" }),
        m("text", "out", "2026-12-03", "8:17 AM", { text: "Morning" }),
        m("call", "in", "2026-12-04", "9:20 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "in", "2026-12-04", "9:22 PM", { text: "Hi" }),
        m("text", "out", "2026-12-04", "9:23 PM", { text: "Hello" }),
        m("sticker", "in", "2026-12-04", "9:24 PM", { stickerId: "fun-grin", stickerEmoji: "😆", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Grin", text: "😆" }),
        m("text", "in", "2026-12-05", "9:30 AM", { text: "Hi sis" }),
        m("emoji", "in", "2026-12-05", "9:31 AM", { text: "🙂" }),
        m("voice", "out", "2026-12-05", "9:35 AM", { duration: 7, seed: 31 }),
        m("text", "in", "2026-12-06", "7:40 PM", { text: "Ok" }),
        m("call", "out", "2026-12-06", "7:45 PM", { callType: "outgoing", callDuration: "1 min 35 sec" }),
        m("text", "in", "2026-12-07", "8:50 AM", { text: "Hello" }),
        m("emoji", "in", "2026-12-07", "8:51 AM", { text: "👋" }),
        m("call", "in", "2026-12-08", "9:10 PM", { callType: "video", callDuration: "3 min 25 sec" }),
        m("emoji", "out", "2026-12-08", "9:13 PM", { text: "😄" }),
        m("text", "in", "2026-12-09", "8:25 AM", { text: "Morning" }),
        m("sticker", "in", "2026-12-09", "8:26 AM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("text", "in", "2026-12-10", "10:15 AM", { text: "Hi" }),
        m("image", "in", "2026-12-10", "10:16 AM", { image: "/demo-photo.svg", caption: "DEMO photo" }),
        m("text", "out", "2026-12-10", "10:20 AM", { text: "Ok" }),
        m("text", "out", "2026-12-11", "8:30 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-11", "8:31 PM", { text: "😊" }),
        m("text", "in", "2026-12-12", "9:05 AM", { text: "Hi sis" }),
        m("call", "in", "2026-12-12", "9:10 AM", { callType: "missed", callDuration: "Tap to call back" }),
        m("voice", "in", "2026-12-13", "6:20 PM", { duration: 6, seed: 33 }),
        m("text", "out", "2026-12-13", "6:25 PM", { text: "Ok" }),
        m("text", "in", "2026-12-14", "9:40 AM", { text: "Morning" }),
        m("emoji", "in", "2026-12-14", "9:41 AM", { text: "☀️" }),
        m("sticker", "in", "2026-12-14", "9:42 AM", { stickerId: "wish-party", stickerEmoji: "🎉", stickerBg: "linear-gradient(145deg,#89f7fe,#66a6ff)", stickerLabel: "Party", text: "🎉" }),
        m("text", "in", "2026-12-15", "8:35 PM", { text: "Hi" }),
        m("emoji", "out", "2026-12-15", "8:36 PM", { text: "👌" }),
        m("text", "in", "2026-12-16", "9:12 AM", { text: "Hello" }),
        m("emoji", "in", "2026-12-16", "9:13 AM", { text: "😄" }),
        m("text", "out", "2026-12-17", "4:15 PM", { text: "Hi" }),
        m("text", "in", "2026-12-17", "4:16 PM", { text: "Bye" }),
        m("emoji", "in", "2026-12-17", "4:16 PM", { text: "👋" }),
      ],
    },
    // DEMO · Rina (seed v11) — same short daily rhythm, slightly
    // different times/order so the two new chats feel distinct.
    {
      id: uid(),
      name: "DEMO · Rina",
      relation: "",
      statusText: "Last seen 4:21 PM",
      lastSeen: "Last seen 4:21 PM",
      avatar: "/avatars/av14.png",
      pinned: true,
      messages: [
        m("text", "in", "2026-12-02", "2:30 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-02", "2:30 PM", { text: "👋" }),
        m("text", "out", "2026-12-02", "2:31 PM", { text: "Hi" }),
        m("text", "in", "2026-12-03", "7:20 PM", { text: "Hi sis" }),
        m("text", "out", "2026-12-03", "7:21 PM", { text: "Hello" }),
        m("emoji", "in", "2026-12-03", "7:22 PM", { text: "😊" }),
        m("call", "in", "2026-12-04", "8:05 PM", { callType: "incoming", callDuration: "2 min 10 sec" }),
        m("sticker", "in", "2026-12-04", "8:07 PM", { stickerId: "wish-pray", stickerEmoji: "🙏", stickerBg: "linear-gradient(145deg,#ffe29f,#ffa751)", stickerLabel: "Pray", text: "🙏" }),
        m("text", "in", "2026-12-05", "9:00 AM", { text: "Morning" }),
        m("emoji", "out", "2026-12-05", "9:01 AM", { text: "☀️" }),
        m("voice", "in", "2026-12-05", "9:05 AM", { duration: 5, seed: 42 }),
        m("text", "out", "2026-12-05", "9:08 AM", { text: "Ok" }),
        m("text", "in", "2026-12-06", "10:40 AM", { text: "Hi" }),
        m("emoji", "in", "2026-12-06", "10:41 AM", { text: "🙂" }),
        m("call", "out", "2026-12-07", "6:15 PM", { callType: "video", callDuration: "2 min 50 sec" }),
        m("text", "in", "2026-12-07", "6:18 PM", { text: "Hello" }),
        m("sticker", "in", "2026-12-07", "6:19 PM", { stickerId: "fun-grin", stickerEmoji: "😆", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Grin", text: "😆" }),
        m("text", "in", "2026-12-08", "8:45 AM", { text: "Good morning" }),
        m("text", "out", "2026-12-08", "8:46 AM", { text: "Morning" }),
        m("call", "in", "2026-12-09", "10:05 PM", { callType: "missed", callDuration: "Tap to call back" }),
        m("text", "in", "2026-12-09", "10:07 PM", { text: "Hi" }),
        m("emoji", "in", "2026-12-09", "10:08 PM", { text: "🌙" }),
        m("text", "in", "2026-12-11", "9:40 AM", { text: "Hello sis" }),
        m("image", "in", "2026-12-11", "9:41 AM", { image: "/demo-photo.svg", caption: "DEMO photo" }),
        m("text", "out", "2026-12-11", "9:45 AM", { text: "Ok" }),
        m("text", "out", "2026-12-12", "7:30 PM", { text: "Hi" }),
        m("emoji", "in", "2026-12-12", "7:31 PM", { text: "👍" }),
        m("call", "out", "2026-12-13", "5:20 PM", { callType: "outgoing", callDuration: "1 min 45 sec" }),
        m("text", "in", "2026-12-14", "9:15 AM", { text: "Morning" }),
        m("sticker", "in", "2026-12-14", "9:16 AM", { stickerId: "wish-thumb", stickerEmoji: "👍", stickerBg: "linear-gradient(145deg,#a8edea,#fed6e3)", stickerLabel: "Good", text: "👍" }),
        m("voice", "out", "2026-12-15", "8:50 PM", { duration: 8, seed: 47 }),
        m("text", "in", "2026-12-15", "8:55 PM", { text: "Ok" }),
        m("emoji", "in", "2026-12-16", "10:12 PM", { text: "😄" }),
        m("sticker", "in", "2026-12-16", "10:13 PM", { stickerId: "wish-moon", stickerEmoji: "🌙", stickerBg: "linear-gradient(145deg,#a1c4fd,#e0c3fc)", stickerLabel: "Moon", text: "🌙" }),
        m("text", "out", "2026-12-17", "4:20 PM", { text: "Hello" }),
        m("text", "in", "2026-12-17", "4:21 PM", { text: "Bye sis" }),
        m("emoji", "in", "2026-12-17", "4:21 PM", { text: "👋" }),
      ],
    },
  ];

  const contacts: Contact[] = shotContacts;

  return {
    version: 11,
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

/** Date+time under every message, e.g. "Dec 20 · 4:32 PM" (no year — owner's rule). */
export function fmtDateTime(iso: string, time: string): string {
  const [y, mo, d] = iso.split("-").map(Number);
  if (!y || !mo || !d) return time ? `${iso} · ${time}` : iso;
  return `${MONTHS[mo - 1]} ${d} · ${time}`;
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
