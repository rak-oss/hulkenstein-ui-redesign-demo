# Hulkenstein Student Web App — Design Spec (Demo)

This document is the build brief for the **working demo redesign** of the Hulkenstein / Edge Course BD student experience. It is written for a later coding pass (Next.js + Codex). It is **not** a rewrite of the production codebase.

**Sources:** logged-in UI audit of https://edgecoursebd.com (1 Dec 2026, Asia/Dhaka), plus comparative audits of 10 Minute School (logged-out only), Chorcha (BCS + HSC 27 profiles), and Apar's Classroom (`web.aparsclassroom.com`). Do not invent product behaviour that was not observed or explicitly requested here.

**Non-negotiables**

- **Mock data only.** No real student names, emails, phones, order IDs, marks, or watch history. Do not copy other platforms' logos, brand colours, screenshots, marketing copy, instructor photos, or UI chrome.
- Keep **Hulkenstein's own brand** (green identity, bison / flexed-arm logo treatment if a clean SVG is supplied; otherwise a typographic wordmark "Hulkenstein" + simple mark — never recreate another site's logo).
- **Bangla + English**, switchable, default Bangla.
- **Light and dark mode**, switchable, persisted in `localStorage`.
- **PC and phone are equal**, not a desktop site that "also works" on a phone.
- Demo must deploy to **Vercel** from a **GitHub** repo.

---

## 1. Brand tokens

Extracted from `edgecoursebd.com` CSS custom properties (`--ec-brand-*`, `--brand`) and confirmed against screenshots. Use these exact values. The live site also sets `--plyr-color-main: #1d931d`.

### 1.1 Colour — light mode

Map these to CSS variables and Tailwind theme tokens.

| Token | Hex | RGB (as in CSS) | Use |
| --- | --- | --- | --- |
| `--brand` / `brand-ink-500` | `#1D931D` | 29 147 29 | Primary CTA, links, progress fill, focus ring, player accent |
| `brand-ink-600` | `#187E18` | 24 126 24 | CTA hover |
| `brand-ink-700` | `#146814` | 20 104 20 | CTA active / pressed |
| `brand-ink-800` | `#115411` | 17 84 17 | Strong text on mint |
| `brand-ink-900` | `#0E430E` | 14 67 14 | Darkest green text |
| `brand-0` | `#F7FCF7` | 247 252 247 | Page wash / subtle green canvas |
| `brand-50` | `#EFFBEF` | 239 251 239 | Hover wash, chips |
| `brand-100` | `#D2F4D2` | 210 244 210 | Selected row, progress track tint |
| `brand-200` | `#A6E8A6` | 166 232 166 | Soft borders, tags |
| `brand-300` | `#72DA72` | 114 218 114 | Logo highlight, success glow |
| `accent-lime` | `#3FCB5A` | — | Optional bright accent (badges, "live") — not body text |
| `footer-green` | `#0C2417` | — | Marketing footer only (not the logged-in app chrome) |
| `footer-green-2` | `#0A3826` | — | Footer alternate / deep forest |
| `forest-3` | `#12351F` | — | Deep forest highlight |
| `ink` | `#17181D` | 23 24 29 | Primary text (`--ec-black`) |
| `ink-secondary` | `#4B5563` | 75 85 99 | Secondary text (`ec-gray-600`) |
| `ink-tertiary` | `#6B7280` | 107 114 128 | Meta, timestamps — **minimum 14px**; do not use the live site's ~9–12px greys |
| `paper` | `#FFFFFF` | — | Surfaces |
| `paper-subtle` | `#F6F7F9` | 246 247 249 | App background (`ec-cus-gray-50`) |
| `line` | `#D7DAE0` | 215 218 224 | Borders (`ec-cus-gray-200`) |
| `gold` | `#F5B800` | — | Streak / points only, never large fills |
| `danger` | `#DC2626` | 220 38 38 | Errors, destructive |
| `warning` | `#CA8A04` | 202 138 4 | Warnings |

Do **not** use the pale mint (`#D2F4D2`) as body text, and do not put grey (`#8FA694` / `#6B7280`) at 12px on `#0C2417` — that combination failed contrast in the audit.

### 1.2 Colour — dark mode

The live dark theme uses a cool near-black shell (sampled `#161C23` / `#101820`) with inverted brand inks from the same CSS file (dark overrides of `--ec-brand-*`).

| Token | Hex | Use |
| --- | --- | --- |
| `paper` / shell | `#161C23` | App background |
| `paper-elevated` | `#1C242C` | Cards, sidebar |
| `paper-subtle` | `#12181E` | Page wash |
| `line` | `#283038` | Borders |
| `ink` | `#F7F8FA` | Primary text |
| `ink-secondary` | `#C5CCD3` | Secondary text (keep contrast ≥ 4.5:1) |
| `brand-ink-500` (dark) | `#3CC43C` | 60 196 60 — primary on dark |
| `brand-ink-600` (dark) | `#30B530` | Hover |
| `brand-ink-700` (dark) | `#72DA72` | Bright accent on dark |
| `brand-0` (dark wash) | `#172522` | 23 37 34 |
| `brand-50` (dark) | `#172C21` | 23 44 33 |

The **video player chrome stays dark in both themes** (as it does today), but lesson lists, notes, comments and controls around it must follow the active theme. Never leave light-theme cards inside a dark shell.

### 1.3 Typography

- **Bangla body + UI:** `Hind Siliguri` (Google Fonts), fallback `Noto Sans Bengali`, then `Nirmala UI`, `Vrinda`, sans-serif. The live site renders Bangla cleanly with a Hind Siliguri-like face; CSS currently ships **Poppins** as the only `@font-face`. The demo should load a real Bangla family so conjuncts stay correct.
- **Latin / English / numbers:** `Poppins` (already on-brand) or `Inter` if Poppins feels heavy at small sizes. Keep one Latin family only.
- **Mono** (timestamps, IDs in mock invoices): `ui-monospace`, `ui-monospace` stack.
- Load fonts with `font-display: swap` and subsets for Latin + Bengali.
- Scale (min sizes — this is a hard fix for the audit's 9–12px problem):

| Role | Size | Weight | Line height |
| --- | --- | --- | --- |
| Display (page title) | 28–32px | 600–700 | 1.25 |
| Section title | 20–22px | 600 | 1.3 |
| Body | 16px | 400 | 1.6 |
| UI label / nav | 14px minimum | 500 | 1.4 |
| Meta / duration / badge | 13–14px minimum | 500 | 1.4 |

Do not set body or nav below 14px. Bangla needs slightly more line-height than English; use `1.6` for paragraphs in both locales.

### 1.4 Shape, space, motion

- Radius: 8px controls, 12px cards, 16px large panels, 9999px pills.
- Spacing: 4/8/12/16/24/32/48.
- Shadows: soft, low; prefer borders in dark mode over heavy drop shadows.
- Motion: 150–200ms ease; respect `prefers-reduced-motion`.
- Focus: 2px solid `brand-ink-500` ring, offset 2px, visible in both themes.

### 1.5 Logo and illustration

- Prefer an official SVG if the later build is given one. Until then: wordmark "Hulkenstein" in brand green + a simple geometric mark (do not redraw copyrighted mascot art from screenshots).
- No 10 Minute School, Chorcha, or ACS marks anywhere.
- Course thumbnails in the demo: solid brand-tint panels with subject initials (e.g. "জীব" / "BIO"), not scraped teacher photos.

---

## 2. Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js** (App Router) + **TypeScript** | Vercel-native, file-based routes, easy i18n |
| Styling | **Tailwind CSS** with the tokens above in `tailwind.config` / `@theme` | Fast, consistent |
| i18n | `next-intl` **or** a tiny `messages/bn.json` + `messages/en.json` with a client `LocaleProvider` | Both locales must be complete for every UI string |
| Theme | `class="dark"` on `<html>`, toggle via `next-themes` or a 20-line script that runs before paint to avoid a flash | The live `/mycourses` page flashes a logged-out header; the demo must not flash theme or auth |
| Data | **Static mock modules** in `src/data/` (`courses.ts`, `lessons.ts`, `materials.ts`, `exams.ts`, `progress.ts`, `notifications.ts`, `user.ts`) | No backend, no auth provider, no Google, no analytics pings |
| Player | Lightweight custom chrome around a **muted, royalty-free sample video** (or a poster + fake timeline if bundling video is heavy). Speeds 0.25x–2x at minimum (the live player goes to 4x; expose 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, and optionally 3, 4) | Do not embed production Vidinfra / student videos |
| PDF / sheets | In-app reader: render **mock multi-page sheets** as HTML/SVG pages (or `react-pdf` with a **self-authored** sample PDF in `/public`). Never deep-link to Google Drive | Fixes the #1 audit pain |
| Deploy | GitHub repo + Vercel (static / default Next hosting). No env secrets required | As requested |

**Out of scope for the demo:** real payments, real Google login, real exam grading, real comments backend, service worker / offline (mention in UI copy as "ডেমো", do not fake an app download of copyrighted classes).

Suggested route layout (locale prefix optional; if using `next-intl`, `app/[locale]/...`):

```
/                     dashboard
/courses              enrolled course list
/courses/[courseId]   chapter / lesson index
/learn/[lessonId]     class player
/library              lecture sheets + দাগানো বই hub
/library/[itemId]     in-site reader
/exams                exam hub
/exams/[examId]       exam start (view or start)
/exams/[examId]/take  practice UI (mock, local state only)
/exams/[examId]/result
/mistakes             mistake notebook
/progress
/notifications
/search
/profile
```

A simple mock "signed-in" shell is enough. No login wall. A `/login` screen may exist as a visual, but it should not collect a real password; a "ডেমোতে ঢুকুন" button is fine.

---

## 3. Information architecture

### 3.1 Logged-in chrome

**PC (≥1024px):** persistent **left sidebar** (collapsible to icons with text tooltips) + slim top bar.

Sidebar, in this order:

1. ড্যাশবোর্ড / Dashboard
2. আমার কোর্স / My courses
3. লাইব্রেরি / Library (sheets + দাগানো বই)
4. এক্সাম / Exams
5. অগ্রগতি / Progress
6. ভুলের খাতা / Mistake notebook

Top bar, right-aligned: **search**, **language (বাংলা | EN)**, **theme**, **notifications** (badge = unread count), **profile** menu (profile, purchase history mock, help placeholder, appearance).

Do **not** put eight marketing links (eligibility calculator, college guide, One Education, company…) in the student top bar. That crowding was a confirmed pain point. Marketing tools can live under a single "আরও / More" item or the marketing homepage, not the study shell.

**Phone (<1024px, design primarily at 390×844 and also check 360×800):**

- Top bar: logo, search icon, notification bell, avatar. No hamburger required if the bottom bar covers primary nav.
- **Bottom tab bar** (thumb reach, labels always visible, 44px min target): হোম, কোর্স, লাইব্রেরি, এক্সাম, অগ্রগতি.
- Mistake notebook, notifications, profile, settings are reached from profile or from contextual links — not crammed into the tab bar.
- **No floating Messenger / chat bubble over the player or tab bar.** If a help entry is needed, put it in the profile menu or a "সাহায্য" text button in the top bar. A chat bubble that covers volume/settings was a confirmed mobile failure on the live site.

### 3.2 Language

- Every string in `bn` and `en`, including empty states, errors, dates, and buttons. The live site mixes "My Course", "How was this lesson?", "No Exams Found" into a Bangla chrome — do not repeat that.
- Dates: Bangla locale uses Bengali or Western numerals consistently (pick Western numerals for times and keep Bengali labels, or offer both; do not mix `mm/dd/yyyy` into Bangla UI).
- Language switch is instant (no full marketing-page reload if possible); persist preference.
- `html lang="bn"` or `lang="en"` updates with the switch.
- Route-based `/en/` is optional; a toggle is required.

### 3.3 Search

Global search overlay / page that queries **courses, lessons, chapters, lecture sheets, দাগানো বই, exams** (the live search only matches course names). Show grouped results, keyboard focus trap, Esc to close. Mock a small index in `src/data/search.ts`.

---

## 4. Page-by-page UI spec

Use one fictional enrolled course: **"HSC 27 Academic Course (Science)"** — a clearly fake title, not a copy of a live product name such as "HSC27 Academic to Admission Course (Revive)". Mock 3–4 subjects (e.g. Biology 2nd Paper, Physics 1st Paper, Chemistry 1st Paper, ICT) and 2–3 chapters each, with 2–4 lessons per chapter. Invent instructor names that are obviously fictional.

### 4.1 Dashboard `/`

Purpose: answer "what should I do now?" in one screen.

**PC layout**

- Greeting + batch chip (HSC 2027, Science) — fictional first name only, e.g. "রিয়া" / "Ria".
- **Continue watching** card: thumbnail, subject, lesson title, remaining time, progress on *this* lesson, primary button "চালিয়ে দেখো". This is the first thing on the page.
- **Today** row: upcoming live class (if any) with time, or "আজকের লাইভ ক্লাস নেই"; next exam chip with date.
- **Per-subject progress** — a row of subject cards, each with a percentage bar and "শেষ ক্লাস" label. Never a single overall-only bar.
- Weekly goal / streak card (e.g. 4/5 classes this week, 3-day streak) — modest gamification, not a paywall.
- Notifications teaser (2 unread) linking to `/notifications`.

**Phone:** continue-watching full width on top; subject progress in a horizontal snap scroller; then today / streak stacked. Bottom tabs visible.

Empty-state rule: if a block has no items, say why and give one action ("প্রথম ক্লাস শুরু করো"), never a blank white card.

### 4.2 Course list `/courses` and chapter list `/courses/[courseId]`

- Course card: title, progress %, last lesson, "Continue".
- Chapter list: subjects as accordion or stacked sections. Each chapter row shows: title, lesson count, exam count, sheet count, chapter progress bar, duration sum.
- Lessons inside a chapter: title, duration, Watched / In progress / Upcoming (if a lesson is a placeholder, label it **"শীঘ্রই আসছে" / "Coming soon"** — the live list currently shows undated items with no duration and no explanation).
- Filters: subject, watched/unwatched, type (class / exam / sheet).
- A "রুটিন" secondary view can show a simple weekly table (mock). Do not build the marketing countdown / upsell blocks above the subject list (a weakness observed on ACS).

### 4.3 Class player `/learn/[lessonId]`

The most important screen after the dashboard.

**PC (two-pane)**

- Left (~62%): video, then a compact meta row (title, subject, duration, watched state).
- Under the video, **tabs**: নোট | বুকমার্ক | মন্তব্য | সংযুক্তি.
- Right (~38%), **sticky** while the video is in view: lesson list for the current chapter, with a subject/chapter switcher at the top. Current lesson highlighted. Each row: title, duration, watched tick. The list scrolls internally; the page itself should not trap the user in a nested-scroll maze — prefer one scroll context on PC if possible, sticky list rather than a second scrollbar *and* a page scrollbar fighting each other (a live-site complaint).
- **Next lesson** and **Previous** buttons under the player and/or at the end of the video. Optional "পরের ক্লাস অটোপ্লে" toggle, default off.
- Speed, quality, captions, ±10s, keyboard shortcuts (Space, J/L or arrow, M, F, numbers for speed) with a visible "কীবোর্ড শর্টকাট" popover.
- Resume: mock a start position (e.g. 12:40 of 1:36:24) and show it on the continue card and on the seek bar.

**Phone**

- Video is **sticky** under the top bar while the user scrolls notes / the lesson list (the live player is not sticky; the list sits far below and the video is lost).
- Lesson list, notes, comments in tabs under the sticky player — not only below the fold with no way back.
- Player settings popover must stay on-screen and must not be covered by any bubble.
- Minimum 44×44px targets for play, ±10s, settings.

**Notes tab:** rich-enough plain editor (bold, list, timestamp insert "এই মুহূর্তে নোট"). Autosave to `localStorage` under a mock lesson key. Prompt text in the active language.

**Bookmarks tab:** list of timestamps the user added ("১২:৪০ — উদ্ভিদ কোষের প্রাচীর"). Click seeks the mock player.

**Comments tab:** mock threaded comments (fictional names). Local "reply" appends to client state only. No network.

**Attachments tab:** links that open the in-site library reader, never a Drive tab.

**Do not include:** Good/Average/Bad as the *only* feedback; a course-level star form can sit at the end of the last lesson, not under every video.

### 4.4 Library + in-site reader `/library`, `/library/[itemId]`

Replace the live path "Material tab → folder → item → View → Google Drive folder" (~6 clicks, leaves the site, permission-dependent).

**Hub**

- Two top-level types: লেকচার শিট / Lecture sheets, and দাগানো বই / Marked books.
- Filter by subject and paper. Each item: title, page count, chapter tag, "শেষ পড়া: পৃষ্ঠা ১২" if opened before (mock).
- One click from a lesson's Attachments tab lands on the matching item.

**Reader**

- In-site, full width. Left (PC) or drawer (phone): chapter / page outline.
- Main pane: paginated mock pages (HTML). Page number, prev/next, slider, zoom, fit width.
- Remember last page in `localStorage`.
- Download can offer the self-authored sample PDF; do not hook Drive.
- A "ক্লাসে ফিরে যাও" link returns to the lesson — the live site currently *replaces* the video with the material card at `?lesson=` and makes it hard to return.

### 4.5 Exam hub `/exams`

The live `/myexams` page shows an English empty state ("No Exams Found") with no button, while real exams live on QZ Test (external). The demo must make exams **first-class and in-site**.

**Hub tabs:** আসন্ন / Upcoming, শেষ / Past, প্র্যাকটিস / Practice, মক / Mock.

Each card: title, subject, question count, duration, marks, date, status (খুলবে / চলছে / শেষ / রেজাল্ট প্রকাশিত).

Start screen (from Chorcha, worth copying the *pattern* only): two actions — **"পরীক্ষা শুরু করুন"** and **"শুধু প্রশ্ন দেখুন"** (view without starting a timed attempt).

**Take UI:** timer, palette/question grid, flag for review, one-question-at-a-time or all-on-one-page toggle, submit confirmation. Scoring is **local and fake** (a fixed answer key in mock data). Never claim these are real Hulkenstein marks.

**Result:** score, percentile or rank among a mock cohort, time taken, per-topic bars, link each wrong item into the mistake notebook, "উত্তরপত্র দেখো".

**Analytics:** a small subject accuracy chart on `/progress` feeds from the same mock results.

### 4.6 Mistake notebook `/mistakes`

Pattern observed on Chorcha (BCS): automatic list of wrong questions + a bookmarks/history hub.

- Tabs: ভুল উত্তর, বুকমার্ক করা প্রশ্ন.
- Filters: subject, chapter, exam.
- Each row: question stem, your answer vs correct (mock), explanation, source tag (e.g. "মক — জীববিজ্ঞান ২য় পত্র, অধ্যায় ১"), "আবার প্র্যাকটিস করো".

### 4.7 Progress `/progress`

- Subject bars and chapter bars (the live site only shows one overall %, e.g. 5%).
- Weekly activity (classes watched, exams taken, minutes) as a simple 7-day chart.
- Streak + optional freeze copy (keep light; this is not Chorcha's jobs product).
- Weekly goal editor (local state): e.g. "এই সপ্তাহে ৫টি ক্লাস".
- Optional **course-internal leaderboard** with **only fictional names**. No real ranks. A short note: "ডেমো ডেটা".
- Do not blur the whole page behind a "take an exam first" modal (Chorcha's gate is a useful nudge, but a student who has already enrolled should see *some* progress from classes alone).

### 4.8 Notifications `/notifications`

Fix the live issues: repeated promo copies, no read/unread, no deep links, no mark-all, no bell badge.

- Unread / All filter.
- Unread styling + badge on the bell.
- Each item has a type (ক্লাস, এক্সাম, অ্যানাউন্সমেন্ট), a time, and a **deep link** to a lesson or exam when relevant.
- "সবগুলো পড়া হয়েছে চিহ্নিত করো".
- Deduped mock list (never three identical coupon toasts).
- Click marks read (local state).

### 4.9 Profile `/profile`

- Display name, batch, group, phone/email as **clearly fake** values.
- Education level + group (keep the useful structure from the live profile).
- Language + theme shortcuts.
- Do not promise a password field if the demo has no password auth (the live profile subtitle mentions password but the form has none for Google users).
- Mock purchase history with a course name, date, amount **BDT**, and a status — the live table omits date, course name and currency symbol.

### 4.10 Empty, loading, and error states

- Skeletons that match layout (do not flash a logged-out header).
- Branded 404 with a link home (the live guessed-URL 404 is a bare unbranded "This page could not be found").
- Helpful empty states with one next action, in the active language.

---

## 5. Responsive rules

| Breakpoint | Shell |
| --- | --- |
| `< 1024px` | Bottom tabs, sticky player, stacked panes, 16px side padding |
| `≥ 1024px` | Sidebar + two-pane player, 24–32px content padding, max content width ~1200px |
| `≥ 1440px` | Do not stretch text to the full screen; keep the measure readable |

- Design phone and PC **together**. Test at 360, 390, 768, 1024, 1280, 1440.
- Bottom tabs + sticky player must not collide; give the player a `bottom` offset equal to the tab bar.
- No horizontal scroll of the shell at 100% zoom. If a table overflows, scroll the table only.
- Settings / speed menus must stay inside the viewport on a 360px width.
- Chat, help, or promo bubbles are **forbidden** over media controls, CTAs, or the tab bar.

---

## 6. Accessibility rules

- Contrast ≥ 4.5:1 for body and UI text in both themes (including footer and meta durations).
- All icon-only buttons have an accessible name (the live bell, avatar, hamburger, and several player controls did not).
- One `h1` per page. The live homepage used multiple `h1`s.
- Banners and course art need real `alt` text, not short codes like "DU A".
- "Now playing" is not colour-only; include a text label and an icon.
- Keyboard: skip link, visible focus, trap in modal/search, player shortcuts documented.
- Forms: labels are visible, not only placeholders.
- Bangla and English both render without tofu; test conjuncts (জ্ঞ, ক্ষ, ট্র).
- `prefers-reduced-motion`.
- Zoom to 200% must reflow (WCAG 1.4.10). The 10 Minute School header failed this; do not clip the language toggle or login/profile control.
- Target size ≥ 44×44px on phone.
- If a PDF iframe is used at all, provide an HTML fallback; heavy iframes (a weakness on ACS) are a last resort.

---

## 7. Content and legal

- UI copy is original, in both locales. Do not paste sales copy, FAQs, or testimonials from 10 Minute School, Chorcha, ACS, or the live Hulkenstein marketing page into the demo.
- Mock questions should be short, original, clearly labelled "ডেমো প্রশ্ন".
- No real coupon codes from the audit (e.g. do not reuse "GTA6").
- No tracking pixels, no real support phone auto-dialers required. A fake "সাহায্য" page with a placeholder number is enough.
- README in the repo: what the demo is, that data is fictional, how to run and deploy.

---

## 8. Acceptance checklist for the later build

- [ ] Light and dark, no first-paint flash
- [ ] বাংলা | EN switch covers every visible string
- [ ] Dashboard shows continue-watching + per-subject progress
- [ ] Player: speed, notes, bookmarks, comments, next/prev, sticky list on PC, sticky video on phone
- [ ] Sheets and দাগানো বই open in-site with chapter navigation; zero Google Drive tabs
- [ ] Exam hub with upcoming/past/practice, start-or-view, result, mistake notebook
- [ ] Notifications have read state, badge, and deep links
- [ ] Search finds lessons and sheets, not only courses
- [ ] Bottom tabs on phone, sidebar on PC, no overlay on controls
- [ ] Mock data only; no third-party branding
- [ ] Deploys to Vercel from GitHub with a README
