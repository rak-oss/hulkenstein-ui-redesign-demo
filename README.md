# Hulkenstein Student App Demo

A responsive Next.js (App Router) + TypeScript + Tailwind CSS demo of a student learning experience for Hulkenstein / Edge Course BD.

**This is a design demo — not the official Hulkenstein site.** All names, classes, questions, marks, dates, and purchase data are fictional. There is no real authentication, backend, analytics, payment, or third-party course video.

Brand colour: `#1D931D`. Bangla is the default language (switch to English in the top bar). Light and dark themes persist in `localStorage`. Desktop uses a left sidebar; phone uses a bottom tab bar.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Player notes, bookmarks, reader page, weekly goal, and notification read state are stored only in this browser.

## Routes

- Dashboard `/`
- Courses `/courses`, chapters `/courses/science`
- Class player `/learn/biology-cell` (mock poster + controls — no production video)
- Library `/library`, in-site reader `/library/cell-notes` (not Google Drive)
- Exams `/exams`, start `/exams/demo-1`, practice `/exams/demo-1/take`, result `/exams/demo-1/result`
- Mistake notebook `/mistakes`
- Progress `/progress`
- Notifications `/notifications`
- Search `/search`
- Profile `/profile`

## Live demo

- Site: https://hulkenstein-ui-redesign-demo.vercel.app
- Source: https://github.com/rak-oss/hulkenstein-ui-redesign-demo

This is a design demo only. Vercel was first deployed from uploaded source; automatic deploys from GitHub need the repo connected in the Vercel project later. No environment variables are required.
