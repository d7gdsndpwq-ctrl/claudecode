# LinkedIn Content Planner

A single-page planning board for drafting, scheduling, and tracking your own
LinkedIn posts and reshares. Built with **React + TypeScript + Vite**, same
stack as the root project, but a fully separate app — its own
`package.json`, its own `dist/`.

## Why this doesn't auto-post

LinkedIn's User Agreement prohibits automated posting, automated engagement,
and bot/scraper access to the platform (no official Marketing/Community
Management API endpoint exists for unattended personal-profile posting or
resharing either). Building something that logs into your account and drives
posts/reshares on a schedule would risk your account being restricted or
banned, so this tool deliberately stops short of that: it helps you plan and
draft, then you paste the text into LinkedIn and publish it yourself.

The workflow:

1. Capture an idea, draft it out, or start from a **Template**.
2. Move it across the board: **Idea → Draft → Ready to post → Posted**.
3. When it's ready, hit **Copy** on the card, paste into LinkedIn, and publish.
4. Click **Mark posted →** to log the date — this feeds the Dashboard's
   posting-cadence stats and nudges.

For reshares, add the original post/article URL and write your own take in
the body — LinkedIn (and your network) reward commentary, not bare reshares.

All data lives in `localStorage` in your browser only. No LinkedIn login, no
API keys, nothing leaves your machine. Use **Settings → Export backup** to
save a JSON copy before clearing browser data or switching machines, and
**Import backup** to restore it.

## Develop

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run lint
```

## If you later want real automated publishing

That requires LinkedIn's official API (Community Management API / Share on
LinkedIn), which needs your own registered LinkedIn Developer app, an
approved product/scopes, and OAuth — LinkedIn reviews and gates this per
app. That's a distinct, larger project from this planning tool and isn't
wired up here.
