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
  - Fake phone status bar on top (editable time / speed / battery).
  - Tab bar: my avatar (left, opens Settings), Chats tab active
    (blue bubble icon + blue underline), Calls tab (grey phone),
    People tab (grey person + green badge "1").
  - Story row: "Story" camera tile with blue + badge, then each
    contact's avatar with a green unread-count badge and truncated
    name. Tapping a story avatar opens that contact's chat.
  - Contact list: avatar, name, relation chip, last message time,
    last message preview (photo icon for images, blocked-call text
    for blocked calls), and a blue phone shortcut on the right that
    opens the chat (no real call).
  - Bottom bar: blue "+" on the left (opens Settings search in normal
    view; in edit mode it adds a new contact) and a blue search icon
    on the right that expands a search field filtering the list.
  - My-profile row and Settings access stay available but must not
    break the Imo look: Settings is reached from the top-left avatar,
    the ⋮ menu, or the bottom "+" (normal view).
- Edit controls stay hidden by default (per earlier requirement):
  the "+" adds a contact only in edit mode; in normal view it opens
  Settings. No edit toolbar/FAB in normal view.
- Dark mode must restyle the whole first page.

## Chat screen
- Unchanged Imo-style chat: status bar, header (back, name/status,
  audio/video call icons, dark toggle, ⋮ menu), date pills, bubbles.
- Messages are sorted chronologically by date then time; saving a
  message with a chosen date/time places it at that exact position.

## Editing (edit mode only)
- Edit mode is a persisted setting, toggled from Settings or the
  chat ⋮ menu. In edit mode: tap a message to edit it, tap the name
  to edit the contact, "+" button adds a message, first-page "+"
  adds a contact.

## Later (business phase — not yet approved to build)
- User self-signup/login accounts, cloud persistence, plans/admin.
  Requires enabling server/database (one-way) — needs explicit
  owner approval before starting.
