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
    ) with an edit mode for name / imo ID / phone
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
   reached from the top-left avatar (Me page). Edit mode is toggled
   only from the Me page studio tools (Settings/Functions) — never
   from inside a chat; the chat ⋮ menu only shows add/edit actions
   while edit mode is already on.
- Edit controls stay hidden by default (per earlier requirement):
  the "+" adds a contact only in edit mode; in normal view it opens
  the popup menu above. No edit toolbar/FAB in normal view.
- Dark mode must restyle the whole first page.

## Home / Chats / Calls / People (2026-12-26 refinement)
- No relation pills anywhere on the home tabs: Chats shows only a
  small blue star/pin (relation in its tooltip), People shows no
  relation marker at all.
- Story row: leftmost own-avatar "+ Story" tile with a blue "+" badge
  at the bottom-right corner.
- Bottom "+" opens the 4-option popup (New Group, New Contacts,
  Scan QR code, More) in normal view; "Scan QR code" opens a real
  camera scanner (getUserMedia + jsQR) that toasts the decoded text.
  In edit mode it still adds a new contact.
- Calls grouping: same contact/date/type/direction within 30 minutes
  merge into one row with a count like (7). Missed and Blocked calls
  show the name and arrow in red; blocked rows read
  "Blocked from calling · <date label>".

## Chat screen
- Unchanged Imo-style chat: header (back, name/status, audio/video
  call icons, ⋮ menu), date pills, bubbles. No fake status bar and
  no dark-mode toggle in the chat (per the owner's video): dark mode
  is toggled only from the Me page's top-right sun/moon icon (and
  the studio tools row there).
- Incoming voice messages render with the incoming dark style
  (direction is authoritative; never the outgoing blue bubble) —
  dark gray bubble in both light and dark mode.
  The voice play button is a white 38px circle with a dark
  triangle/pause; waveform bars are ~3px wide in a 24px-high strip.
  No heart/love reaction icon next to bubbles.
- Photo/video messages: the time pill sits inside the bottom-right
  corner of the media (dark translucent pill, white text), and an
  optional centered play icon marks video media (editor checkbox).
  Image bubbles have NO frame: no background, padding or border
  around the photo — the image sits directly on the chat background
  like real Imo (caption, if any, below the image).
- Typing in the message input swaps the blue mic button for a Send
  button as soon as the trimmed text is non-empty (in normal view
  too, not only edit mode); Send appends the text as an outgoing
  message and clears the box. Enter also sends. Empty box = mic.
- The white circular scroll-down (⌄) button is hidden by default
  and appears only after the user scrolls up away from the bottom.
- No palette (🎨) icon inside the message input box; the sticker
  panel is still reachable from the editor (add-message sheet).
- The dashed editing outline appears only in edit mode on hover;
  call cards have no border in normal view.
- Call bubbles: title is medium weight (500), and the time sits on
  the SAME baseline as the title (not dropped below). The incoming/
  missed phone icon inside the pale circle is slightly smaller and
  centered. Incoming bubbles show a light-gray outline ♡ reaction
  icon outside the bubble, vertically centered on the right.
- Typography must match real Imo beta (owner's side-by-side screenshot,
  2026-12-29): Roboto Medium rendering — message text, list previews,
  subtitles and times at weight 500; names/headings at 600–700. Never
  leave body text at the thin web default (400).
- Bubble timestamps are date + time together WITHOUT the year
  ("Dec 23 · 6:36 PM", owner's rule 2026-12-29) everywhere fmtDateTime
  is used (text meta, call time, photo pill, emoji/sticker pills).
  Bubble sizing follows real Imo: ~16px/500 body text, ~9px×12px
  padding, ~18px radius, time on the same baseline as the last line.
- Quick reply is a slim Imo-style bar (💎, Ok, ?, 😊, Hello, …)
  above the input; items send as text/emoji outgoing messages.
- Toasts appear below the header at the top so they never cover
  the message input box.
- Messages are sorted chronologically by date then time; saving a
  message with a chosen date/time places it at that exact position.

## No verified ticks (2026-12-29)
- The verified "✓" badge is removed everywhere (owner request):
  contact avatars in the list/People/Calls screens, the chat header
  avatar, the Me-page phone row, and the "✓ Verified টিক দেখান"
  editor option. The stored `verified` field stays in saved data
  but is never rendered or editable.

## Me page (2026-12-26 refinement)
- Default profile name is "Busaba Lamai" (editable inline, saved).
- "My Diamonds" row shows five small blue diamond badges on the
  right before the chevron.

## Editing (edit mode only)
- Edit mode is a persisted setting, toggled only from the Me page
  studio tools. In edit mode: tap a message to edit it, tap the name
  to edit the contact, "+" button adds a message, first-page "+"
  adds a contact. Date and time use native pickers; the stored
  display format stays "h:mm AM/PM" so chronological sorting is
  unchanged.

## Later (business phase — not yet approved to build)
- User self-signup/login accounts, cloud persistence, plans/admin.
  Requires enabling server/database (one-way) — needs explicit
  owner approval before starting.

## DEMO sample chats (seed v11, 2026-12-29)
- Five clearly DEMO-labelled chats: DEMO · Arif, DEMO · Rahul,
  DEMO · Suman, DEMO · Smile, DEMO · Rina. Short English messages,
  calls/missed/video calls, voice notes, emoji, stickers and one
  generic DEMO-marked photo each (Dec 2–17). No money/win/commission
  or payment-proof content; the Ismail VIP/payment image is never
  copied into DEMO chats.
- Pinning (2026-12-29): every chat row has a pin button (bookmark
  icon) next to the call shortcut; toggling it sets `pinned`, and
  pinned chats float to the top of the Chats and People lists
  (stable order, saved array order unchanged). The same toggle
  exists in the contact editor ("📌 Pinned — চ্যাট লিস্টের উপরে
  রাখুন"). Pinned rows keep the small pin indicator by the name.
