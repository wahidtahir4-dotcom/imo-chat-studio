export type MsgKind = "text" | "voice" | "call" | "emoji";
export type CallType = "missed" | "canceled" | "audio" | "video" | "incoming" | "outgoing";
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
}

export interface Contact {
  id: string;
  name: string;
  relation?: string;
  statusText: string;
  avatar?: string; // data URL
  verified?: boolean;
  messages: ChatMessage[];
}

export interface StudioState {
  version: number;
  myName: string;
  myAvatar?: string;
  contacts: Contact[];
  activeId: string;
  statusTime: string;
  battery: string;
  speed: string;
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
    verified: true,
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
      m("voice", "out", "2026-12-07", "9:21 PM", { duration: 2, seed: 21 }),
      m("voice", "out", "2026-12-07", "9:21 PM", { duration: 4, seed: 34 }),
      m("call", "out", "2026-12-07", "9:21 PM", { callType: "outgoing", callDuration: "0 min" }),
      m("call", "out", "2026-12-07", "9:24 PM", { callType: "outgoing", callDuration: "2 min 1 sec" }),
      m("voice", "out", "2026-12-07", "9:24 PM", { duration: 2, seed: 22 }),
      m("voice", "out", "2026-12-07", "9:26 PM", { duration: 5, seed: 25 }),
      m("call", "out", "2026-12-25", "6:50 PM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("voice", "out", "2026-12-25", "6:50 PM", { duration: 6, seed: 26 }),
      m("call", "out", "2026-12-25", "6:53 PM", { callType: "canceled", callDuration: "Tap to call again" }),
      m("call", "out", "2026-12-25", "6:59 PM", { callType: "canceled", callDuration: "Tap to call again" }),
    ],
  };

  const demo = (name: string, relation: string, status: string): Contact => ({
    id: uid(),
    name,
    relation,
    statusText: status,
    verified: true,
    messages: [
      m("text", "in", "2026-12-24", "8:02 PM", { text: "আসসালামু আলাইকুম, কেমন আছেন?" }),
      m("text", "out", "2026-12-24", "8:05 PM", { text: "ওয়ালাইকুম আসসালাম, আলহামদুলিল্লাহ ভালো। আপনি কেমন আছেন?" }),
      m("voice", "in", "2026-12-24", "8:07 PM", { duration: 12, seed: 31 }),
      m("call", "in", "2026-12-25", "9:15 AM", { callType: "incoming", callDuration: "3 min 20 sec" }),
      m("emoji", "out", "2026-12-25", "9:16 AM", { text: "❤️" }),
    ],
  });

  const contacts: Contact[] = [
    ummeda,
    demo("রহিমের মা", "ছেলের মা", "Last seen 6:42 PM"),
    demo("করিমের বউ", "বউ", "online"),
    demo("সালমা বেগম", "মেয়ের মা", "Last seen 5:10 PM"),
    demo("জামাই বাবু", "জামাই", "Last seen 4:58 PM"),
    demo("পুত্রবধূ নুসরাত", "পুত্রবধূ", "online"),
    demo("আবদুল চাচা", "", "Last seen yesterday"),
    demo("মিজান ভাই", "", "Last seen 1:20 PM"),
  ];

  return {
    version: 1,
    myName: "আমি",
    contacts,
    activeId: ummeda.id,
    statusTime: "7:36",
    battery: "16",
    speed: "0.09",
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

export function lastMessagePreview(c: Contact): string {
  const last = c.messages[c.messages.length - 1];
  if (!last) return "এখনো মেসেজ নেই — যোগ করুন";
  if (last.kind === "text") return last.text || "";
  if (last.kind === "emoji") return last.text || "😊";
  if (last.kind === "voice") return `🎤 ভয়েস মেসেজ · ${fmtDur(last.duration)}`;
  const map: Record<string, string> = {
    missed: "Missed Audio Call",
    canceled: "Canceled",
    audio: "Audio call",
    video: "Video call",
    incoming: "Audio call",
    outgoing: "Audio call",
  };
  return `📞 ${map[last.callType || "audio"]}`;
}
