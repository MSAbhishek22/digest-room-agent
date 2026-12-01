# Digest Room Agent

**Your team's whole day, in one morning digest.**

A shared room where an agent posts the team's morning digest — every open opportunity, earliest deadline first. One ✅ claims an item and turns it into a task card. At day's end the agent posts the recap and pings the owners of anything due within 48 hours.

---

## 🔍 Submission Information

- **🌐 Live app:** https://digest-room-agent.vercel.app — the front page is public; the room behind it needs a free account.
- **What it does:** A team keeps its opportunities in one room. Each morning the agent posts every open one, earliest deadline first — expired items are left out, never posted as if claimable. A teammate claims an item with one ✅ and gets a task card. The end-of-day summary reports what was claimed, what is still open, and what expired.
- **Stack:** React 19 + React Router 8 on the agent-native framework (`@agent-native/core`), Vite, TypeScript, Drizzle ORM, the Vercel AI SDK, Tailwind CSS. Deployed on Vercel.
- **Code:** This repo. The digest rules live in `server/digest-room/`; the actions live in `actions/`.

## The loop, in four steps

1. **Create a free account.** Sign-up asks for an email and sends a verification link. The room behind it is private to your team.
2. **You land in your Digest Room.** A new room starts empty, on purpose.
3. **Press "Seed demo data".** The room fills with four demo opportunities and three demo teammates, all labelled DEMO.
4. **Run the loop.** "Post morning digest", claim an open item with ✅, then "Post end-of-day summary". The buttons call the same actions the agent's chat tools call, so the UI and the agent can never disagree about the room.

## Results — counted, with the method

- **17 of 17 unit tests pass.** They cover the digest rules in `server/digest-room/logic.test.ts`: digest ordering (earliest deadline first), expiry (an item one second past its deadline is out; exactly at the deadline is still in), claims (one claim makes exactly one card; claiming twice returns the same card; an expired or unknown item cannot be claimed), the end-of-day summary, the 48-hour ping window, and the demo seeds. Method: `pnpm test` (Vitest), run on 1 Dec 2026 against the code in this repo — 17 passed, 0 failed.
- **5 digest actions** — `seed-demo`, `post-digest`, `claim-opportunity`, `list-room`, `post-eod-summary`. One action surface, shared by the room UI and the agent.
- **4 demo opportunities** — three open, one expired on purpose, with deadlines set relative to seeding time (+2 days, +5 days, +9 days, −1 day), so the demo runs the same way every time.
- **48-hour ping window** — claimed tasks due within 48 hours get their owners pinged in the end-of-day summary. Unclaimed items have no owner, so they are never pinged.

## Honest limits

- **The room is private — there is no public demo.** A digest holds a team's real work, so there is no guest mode and no shared demo account. The live front page explains the loop and shows the exact demo data; it is not a preview of anyone's data.
- **The demo data is sample data.** The four opportunities and three teammates are labelled DEMO inside the app. They show the loop; they are not live listings.
- **The agent prepares — it never enters you into anything.** Claiming creates a task card: preparation only. Humans register, submit, and pay. The agent never claims on a human's behalf without their ✅.
- **Sign-up needs a working email.** Accounts are confirmed through a verification link, and the digest lives in the room — there is no email or chat digest delivery in this app.

## How it was built

- The app is built on the agent-native "Chat" starter: a chat shell with durable threads, auth, and live sync, with the app and the agent sharing one action surface. The Digest Room work sits on top of that base — the room screen (`app/routes/room.tsx`), the digest logic and store (`server/digest-room/logic.ts`, `store.ts`), and the five actions in `actions/`.
- The public front page is recent work (30 Nov 2026). Before it, every signed-out visitor landed on the sign-in screen, because the framework's auth guard switched on by default once marketing copy was set. That was a routing accident, not a choice. Now signed-out visitors get the landing page with the loop, the counted results, and the honest limits — and `/room` and `/chat` still send you to sign-in, as they should.
- The wider Digest Room concept also lives in the sister repo [digest-room](https://github.com/MSAbhishek22/digest-room). This repo is the agent-native app built from it.

## Run it locally

```bash
corepack enable
pnpm install
pnpm dev
```

Checks: `pnpm test` runs the unit tests; `pnpm typecheck` type-checks the app.
