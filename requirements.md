# Imo Chat Studio — Product Requirements

## Core product
Imo-style mobile PWA chat mockup studio. The user edits names, photos,
dates, times, messages (text / voice / call / emoji / image / sticker)
to recreate chat screenshots. All data is browser-local (localStorage)
for now; accounts/cloud are a later business phase.

## First page (home / chat list) — Imo-style
- On app open the user must land on the FIRST page (chat list), never
  straight inside a chat. A chat opens only when a contact is tapped;
  the back button returns to the first page.
- The first page mirrors real Imo's home screen (reference: user's
  screenshot, 2026-12-25):
  - No fake phone status bar: only the phone's real system bar shows
    (the earlier editable fake time / Wi-Fi / SIM / battery bar was
    removed entirely, per the owner's installed-app screenshot).
  - Tab bar: my avatar (left, opens the Me page), Chats tab active
    (blue bubble icon + blue underline), Calls tab (grey phone),
    People tab (grey person + green badge "1"). All three tabs are
    functional:
    - Chats: story row + chat list (unchanged look).
    - Calls: "All / Missed" filter row + call history built from
      every contact's call messages, newest first; nearby calls from
      the same contact (same type/direction, within 30 minutes) are
      grouped with counts like (3), (7), (15); outgoing ↗ blue,
      missed ↙ red with the name in red; date label "Today, 12:18 AM"
      style; video calls get a blue video icon. Tapping a row opens
      that chat.
    - People (Contacts): New Contacts, New Group, Call History and
      Channels actions on top, then a "Sort by status" heading, then
      the contact list with "Last seen …" as the subtitle (separate
      editable field from the chat-header status) and a blue phone
      shortcut.
  - Story row (Chats tab only): leftmost own-avatar "+ Story" tile,
    then each contact's avatar with a green unread-count badge and
    truncated name. Tapping a story avatar opens that contact's chat.
  - Chat list: avatar, name, a small pin/star icon when a relation is
    set (no large relation chip), last message time,
    last message preview (photo icon for images, blocked-call text
    for blocked calls), and a blue phone shortcut on the right that
    opens the chat (no real call).
  - Me page (tapping the top-left avatar): full-screen page in real
    Imo's layout — header with ✕,
    "Me" title and a sun/moon dark-mode toggle at the top right;
    profile row (avatar with camera badge, my name, imo ID, phone
    with verified tick) with an edit mode for name / imo ID / phone
    (chevron opens inline fields, auto-saved to localStorage); menu
    groups Switch Account / Security &
    Privacy / Settings / My Diamonds / Premium / My Files / iBubble /
    Share imo / Help & Feedback (decorative rows in this mockup
    phase, Settings returns to the list). No clutter below the
    required rows beyond the studio tools (edit-mode toggle,
    Install, Backup/Restore, demo reset), which the owner needs to
    keep using the app.
  - Bottom bar: blue "+" on the left opens an Imo-style popup in
    normal view (New Group, New Contacts, Scan QR code, More); in
    edit mode it adds a new contact. The Me page is opened from the
    top-left avatar. A blue search icon
    on the right that expands a search field filtering the list.
  - Settings access stays available without breaking the Imo look:
    reached from the top-left avatar (Me page) or the chat ⋮ menu.
- Edit controls stay hidden by default (per earlier requirement):
  the "+" adds a contact only in edit mode; in normal view it opens
  the popup menu above. No edit toolbar/FAB in normal view.
- Dark mode must restyle the whole first page.

## Chat screen
- Unchanged Imo-style chat: header (back, name/status, audio/video
  call icons, ⋮ menu), date pills, bubbles. No fake status bar and
  no dark-mode toggle in the chat (per the owner's video): dark mode
  is toggled only from the Me page's top-right sun/moon icon (and
  the studio tools row there).
- Incoming voice messages render with the incoming dark style
  (direction is authoritative; never the outgoing blue bubble).
  The voice play button is a white circle with a dark triangle/pause.
- The dashed editing outline appears only in edit mode on hover;
  call cards have no border in normal view.
- Quick reply is a slim Imo-style bar (💎, Ok, ?, 😊, Hello, …)
  above the input; items send as text/emoji outgoing messages.
- Toasts appear below the header at the top so they never cover
  the message input box.
- Messages are sorted chronologically by date then time; saving a
  message with a chosen date/time places it at that exact position.

## Editing (edit mode only)
- Edit mode is a persisted setting, toggled from Settings or the
  chat ⋮ menu. In edit mode: tap a message to edit it, tap the name
  to edit the contact, "+" button adds a message, first-page "+"
  adds a contact. Date and time use native pickers; the stored
  display format stays "h:mm AM/PM" so chronological sorting is
  unchanged.

## Later (business phase — not yet approved to build)
- User self-signup/login accounts, cloud persistence, plans/admin.
  Requires enabling server/database (one-way) — needs explicit
  owner approval before starting.
