# Imo Chat Studio — প্রজেক্ট রিপোর্ট

**তারিখ:** ২৬ ডিসেম্বর ২০২৬
**লাইভ সাইট:** https://imochat-qhsi34ha.manus.space
**GitHub রিপোজিটরি:** https://github.com/wahidtahir4-dotcom/imo-chat-studio

## সংক্ষিপ্ত বিবরণ

Imo Chat Studio একটি React + TypeScript + Vite ভিত্তিক, mobile-friendly PWA chat mockup অ্যাপ। অরিজিনাল Imo অ্যাপের ইন্টারফেসের আদলে তৈরি এই অ্যাপে নাম, ছবি, মেসেজ, তারিখ/সময়, ভয়েস মেসেজ, স্টিকার ও কলসহ প্রায় সবকিছু নিজের মতো করে এডিট করা যায়। মূল উদ্দেশ্য — স্ক্রিনশট ও ভিডিও বানানোর জন্য বাস্তবসম্মত চ্যাট দৃশ্য (mockup) তৈরি করা, যেখানে প্রতিটি উপাদান নিজের পছন্দমতো বসানো যায়।

অ্যাপটি Imo-এর মতোই হোম পেজ (Chats ট্যাব) থেকে খোলে, কোনো নির্দিষ্ট চ্যাটের ভেতরে সরাসরি ঢোকে না।

## সম্পন্ন ফিচারসমূহ

### হোম পেজ ও নেভিগেশন (Chats / Calls / People ট্যাব)

- Chats, Calls ও People/Contacts ট্যাব অরিজিনাল Imo-এর মতো সাজানো।
- Chats স্টোরি রো-এর একদম বামে নিজের অ্যাভাটারসহ `+ Story` টাইল (নিচে ডান কোণে নীল `+` ব্যাজ)।
- চ্যাট লিস্ট থেকে relation chip (যেমন ছেলের মা, বউ) সরানো হয়েছে; শুধু ছোট star/pin ইঙ্গিত থাকে। People ট্যাবেও relation pill নেই।
- নিচের `+` বাটনে Imo-এর মতো ৪টি অপশনের পপআপ মেনু — New Group, New Contacts, Scan QR code, More; এডিট মোডে এখান থেকে contact যোগ করা যায়।
- Calls ট্যাবে একই কন্টাক্টের কাছাকাছি সময়ের কল একটি রো-তেই গ্রুপ হয়ে নামের পাশে সংখ্যাসহ দেখায়, যেমন `Raja(7)`।
- Missed/Blocked কলের নাম ও অ্যারো লাল রঙের।
- People ট্যাবে New Contacts, New Group, Call History ও Channels অ্যাকশন এবং Sort by status হেডার।
- কোনো fake Android status bar/navigation bar নেই।

### চ্যাট স্ক্রিন

- Incoming ভয়েস মেসেজ dark gray (Light Mode-এ সাদা) বাবলে দেখায়; Play বাটন সাদা গোল, waveform ও বাটনের আকার অরিজিনাল Imo-এর কাছাকাছি।
- Missed Audio Call বাবলে `Tap to call back` ও সময় একই baseline-এ; টাইটেল font-weight 500; বাবলের বাইরে ডানপাশে হালকা ধূসর outline heart reaction।
- ছবির বাবলে কোনো বাড়তি frame/border/background/padding নেই — ছবিটি সরাসরি চ্যাট ব্যাকগ্রাউন্ডে বসে।
- ইনপুট বক্সে টাইপ শুরু করলেই (`value.trim().length > 0`) Mic আইকন Send বাটনে বদলে যায় — সাধারণ মোডেও; Send ক্লিক বা Enter-এ মেসেজ যায়, খালি ইনপুটে Mic দেখায়।
- ইনপুট বক্স থেকে palette (🎨) আইকন সরানো হয়েছে।
- উপরে Quick Reply বার অরিজিনাল Imo-এর মতো সরু — diamond আইকন, Ok, ?, emoji, Hello জাতীয় ছোট chip।
- Toast নোটিফিকেশন হেডারের নিচে (উপরে) দেখায়, ইনপুট বক্স ঢাকে না।
- স্ক্রল-ডাউন arrow ডিফল্টভাবে লুকানো; শুধু উপরে স্ক্রল করলেই দেখা যায়।
- Dark mode সাপোর্ট আছে।

### এডিটিং

- চ্যাটের ভেতর থেকে এডিট মোড বাটন সরিয়ে Me / Settings / Functions মেনুতে রাখা হয়েছে; ডিফল্টভাবে এডিট কন্ট্রোল লুকানো থাকে।
- মেসেজ যোগ করার সময় native date/time picker; নির্বাচিত তারিখ/সময় অনুযায়ী মেসেজটি chronological জায়গায় নিজে নিজে বসে যায়।
- Me পেজে নাম, imo ID ও ফোন নম্বর এডিটযোগ্য।
- My Diamonds রো-এর ডানপাশে ছোট ব্যাজ আইকন।
- QR কোড পেজে স্ক্যানার আইকনে চাপলে আসল ক্যামেরা স্ক্যানার চালু হয়।

## সর্বশেষ আপডেট — Missed Audio Call আইকন

ব্যবহারকারীর দেওয়া অরিজিনাল Imo স্ক্রিনশট (1080×2400) থেকে সরাসরি মাপ নিয়ে Missed/Blocked কল আইকনটি রেফারেন্সের সাথে মেলানো হয়েছে:

- সাদা গোল সার্কেলের মাঝে লাল ফোন রিসিভার, তার ডান-উপর দিকে ছোট `↙` তীর — দুটোই একই লাল রঙের compact glyph।
- রেফারেন্সে সার্কেলের ব্যাস প্রায় 155px, ভেতরের লাল glyph প্রায় 52×52px — অর্থাৎ সার্কেলের প্রায় এক-তৃতীয়াংশ। এই অনুপাতেই আইকনটি বানানো হয়েছে।
- লাল রঙটি রেফারেন্স ছবি থেকে স্যাম্পল করা: `#f64f44`।
- শুধু missed/blocked আইকন পরিবর্তন করা হয়েছে; incoming, outgoing ও video কল আইকন অপরিবর্তিত রাখা হয়েছে। অন্য কোনো ডিজাইন বা ফাংশনে হাত দেওয়া হয়নি।

## টেকনোলজি

- React + TypeScript + Vite (PWA — manifest ও service worker সহ static build)
- স্টাইলিং: কাস্টম CSS (`client/src/index.css`)
- Service worker cache: `imo-studio-v13`

## প্রজেক্ট স্ট্রাকচার

| ফাইল | কাজ |
| --- | --- |
| `client/src/imo/App2.tsx` | মূল অ্যাপ — ট্যাব, হোম, Calls, People, Me পেজ |
| `client/src/imo/ChatScreen.tsx` | চ্যাট স্ক্রিন ও সব ধরনের মেসেজ বাবল |
| `client/src/imo/bits.tsx` | CallIcon, Waveform, Avatar ইত্যাদি ছোট কম্পোনেন্ট |
| `client/src/imo/types.ts` | TypeScript টাইপ সংজ্ঞা |
| `client/src/index.css` | পুরো অ্যাপের স্টাইল |
| `client/public/sw.js` | PWA service worker |

## চালানোর নিয়ম

```bash
pnpm install
pnpm dev:static      # ডেভেলপমেন্ট সার্ভার
pnpm run build:static # প্রোডাকশন বিল্ড
```

## অবস্থা ও নোট

- সর্বশেষ commit: Missed কল আইকন রেফারেন্স অনুযায়ী মেলানো।
- এটি একটি mockup অ্যাপ — আসল মেসেজিং সার্ভার, অ্যাকাউন্ট সিস্টেম বা রিয়েল কলিং নেই; সব ডেটা ব্রাউজারেই থাকে।
- ভবিষ্যতে ব্যবসায়িক ব্যবহারের কথা ভাবলে অ্যাকাউন্ট সিস্টেম ও ব্যাকএন্ড যুক্ত করতে হবে।
