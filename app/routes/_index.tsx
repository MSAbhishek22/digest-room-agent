import { useSession } from "@agent-native/core/client/hooks";
import { Link } from "react-router";

import { APP_TITLE } from "@/lib/app-config";

import "../styles/landing.css";

/**
 * The public front door.
 *
 * Until now `/` was the starter template's one-line sign-in redirect, so a
 * signed-out visitor met an account form before they met the product. The
 * room itself stays private — a team's digest is the team's data — but the
 * front door is public: what the product is, how a visit works, and where
 * its limits are, in the Morning Desk's own design language.
 *
 * Every claim on this page comes from the app itself: the marketing copy in
 * `server/plugins/auth.ts`, the loop rules in `server/digest-room/logic.ts`,
 * and the built-in demo data seeded by the `seed-demo` action.
 */

const SIGN_IN_HREF = "/sign-in?return=%2Froom";
const GITHUB_HREF = "https://github.com/MSAbhishek22/digest-room-agent";

const SERIF = "Georgia, 'Times New Roman', serif";
const MONO = "ui-monospace, Menlo, monospace";
const INK = "#1C1A17";
const FADED = "#5C564C";
const VERMILION = "#C2410C";
const LINE = "#E3DCCB";
const PAPER = "#FAF6EE";

export function meta() {
  const title = `${APP_TITLE} — Your team's whole day, in one morning digest`;
  const description =
    "Digest Room Agent posts your team's morning digest — every open opportunity, earliest deadline first. Claim one with a single ✅ and it becomes your task card; at day's end the agent recaps what was claimed, what is still open, and pings the owners of anything due within 48 hours.";
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
}

/**
 * The app's built-in demo data, as `seed-demo` seeds it. Deadlines are
 * relative to the moment of seeding, so they are described, not dated.
 */
const DEMO_ITEMS = [
  {
    title: "Builder.io Agent-Native Hackathon",
    deadline: "2 days after you seed",
    prize: "$10,000 cash (Grand $5,000)",
    fitNote: "This entry — the room itself is the demo. Clips recording + form.",
    state: "open" as const,
  },
  {
    title: "NEAR Hackathon 2026 — Guarded Wallet",
    deadline: "5 days after you seed",
    prize: "$250,000 in NEAR (Grand $55,000)",
    fitNote: "Guarded wallet built; needs payout address + X post + form.",
    state: "open" as const,
  },
  {
    title: "Future Health — Preventive Signal Front Door",
    deadline: "9 days after you seed",
    prize: "$105,000 (1st $50,000)",
    fitNote: "Registered, statement #4; prototype sprint 15–19 Nov.",
    state: "open" as const,
  },
  {
    title: "Flip the Switch — Digest Room (original)",
    deadline: "1 day before you seed",
    prize: "$10,000 pool (Best Business Workflow $2,000)",
    fitNote: "SUBMITTED 5 Nov — expired in this demo on purpose.",
    state: "expired" as const,
  },
];

const JUDGE_STEPS = [
  {
    title: "Create a free account",
    body: "Sign-up asks for an email and sends a verification link. That account is yours — the room behind it is private to you and your team.",
  },
  {
    title: "You land in your Digest Room",
    body: "Sign-in returns you to /room — the Morning Desk. A new room starts empty, on purpose.",
  },
  {
    title: "Press “Seed demo data”",
    body: "The room fills with the four DEMO opportunities below and three demo teammates (Aayushi, Rohan, Meera), all labelled demo items.",
  },
  {
    title: "Run the loop",
    body: "“Post morning digest”, pick a teammate, claim an open item with ✅, then “Post end-of-day summary”. The buttons call the same actions the agent's chat tools call, so the UI and the agent can never disagree about the room.",
  },
];

const RESULTS = [
  {
    count: "17",
    label: "unit tests",
    body: "Cover the digest rules in server/digest-room/logic.test.ts — digest ordering, one-✅-one-card claims, expiry, the 48-hour ping window, and the demo seeds.",
  },
  {
    count: "5",
    label: "actions",
    body: "seed-demo, post-digest, claim-opportunity, list-room, post-eod-summary. The room UI and the agent share one action surface.",
  },
  {
    count: "4",
    label: "demo opportunities",
    body: "Seeded on demand and labelled DEMO — three open, one expired on purpose, so the whole loop runs solo.",
  },
  {
    count: "48h",
    label: "ping window",
    body: "Claimed tasks due within 48 hours get their owners pinged in the end-of-day summary. Unclaimed items have no owner, so they are never pinged.",
  },
];

const LIMITS = [
  {
    title: "The room is private — there is no public demo.",
    body: "A digest holds a team's real work, so there is no guest mode and no shared demo account. This page is the front door, not a preview of anyone's data; the loop above is the honest way in.",
  },
  {
    title: "The demo data is sample data — with moving dates.",
    body: "The four opportunities and three teammates are labelled DEMO inside the app. They demonstrate the loop; they are not live listings. Their deadlines are set relative to the moment you press “Seed demo data” — two, five, and nine days out, and one already a day past — so the demo always runs the same way, and the past-due one demonstrates the other half of the rule: expired items are never claimable.",
  },
  {
    title: "The agent prepares — it never enters you into anything.",
    body: "Claiming creates a task card: preparation only. Humans register, submit, and pay; the agent never claims on a human's behalf without their ✅.",
  },
  {
    title: "Sign-up needs a working email.",
    body: "Accounts are confirmed through a verification link, and the digest lives in the room — there is no email or chat digest delivery in this app.",
  },
];

function CtaRow() {
  const { session, status } = useSession();
  const signedIn = status === "authenticated" && session;
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      {signedIn ? (
        <Link
          to="/room"
          className="inline-flex min-h-[44px] items-center rounded-md px-5 py-2 text-[15px] font-semibold text-white"
          style={{ background: VERMILION }}
        >
          Open your Digest Room
        </Link>
      ) : (
        <>
          <a
            href={SIGN_IN_HREF}
            className="inline-flex min-h-[44px] items-center rounded-md px-5 py-2 text-[15px] font-semibold text-white"
            style={{ background: VERMILION }}
          >
            Create your account
          </a>
          <a
            href={SIGN_IN_HREF}
            className="inline-flex min-h-[44px] items-center rounded-md border px-5 py-2 text-[15px] font-semibold"
            style={{ borderColor: INK, color: INK, background: "#FFFFFF" }}
          >
            Sign in
          </a>
        </>
      )}
      <a
        href={GITHUB_HREF}
        target="_blank"
        rel="noreferrer"
        className="inline-flex min-h-[44px] items-center px-2 py-2 text-[15px] font-semibold underline underline-offset-4"
        style={{ color: INK }}
      >
        Read the code
      </a>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div style={{ background: PAPER, color: INK }} className="min-h-screen">
      <main className="mx-auto w-full max-w-[880px] px-4 pb-16 pt-6 sm:px-6">
        {/* Masthead */}
        <header className="border-b-2 pb-4" style={{ borderColor: INK }}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p
              className="text-[22px] leading-tight"
              style={{ fontFamily: SERIF }}
            >
              Digest Room Agent
            </p>
            <span
              className="rounded-full px-2.5 py-1 text-[12px] font-bold tracking-wide"
              style={{ background: INK, color: PAPER }}
            >
              FREE &amp; OPEN SOURCE
            </span>
          </div>
          <h1
            className="mt-5 text-[36px] leading-[1.15] sm:text-[44px]"
            style={{ fontFamily: SERIF }}
          >
            Your team&rsquo;s whole day, in one morning digest.
          </h1>
          <p
            className="mt-3 max-w-[640px] text-[16px] leading-relaxed"
            style={{ color: FADED }}
          >
            Digest Room Agent posts your team&rsquo;s morning digest — every
            open opportunity, earliest deadline first. Claim one with a single
            ✅ and it becomes your task card; at day&rsquo;s end the agent
            recaps what was claimed, what is still open, and pings the owners
            of anything due within 48 hours.
          </p>
          <CtaRow />
          <p
            className="mt-3 text-[12px]"
            style={{ color: FADED, fontFamily: MONO }}
          >
            No account yet? Creating one takes an email address — the room
            behind it is private to your team.
          </p>
        </header>

        {/* Problem → solution → outcome */}
        <section
          aria-label="The problem, the fix, the outcome"
          className="mt-8 grid gap-3 md:grid-cols-3"
        >
          <article
            className="rounded-md border bg-white p-5"
            style={{ borderColor: LINE }}
          >
            <p
              className="text-[12px] font-bold uppercase tracking-wide"
              style={{ color: FADED, fontFamily: MONO }}
            >
              The problem
            </p>
            <h2
              className="mt-2 text-[20px]"
              style={{ fontFamily: SERIF }}
            >
              Deadlines scatter; good work expires unseen
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed">
              Opportunities pile up across chats, inboxes and documents.
              Nobody holds the whole list, so items pass their deadline
              unclaimed — and the team only finds out afterwards.
            </p>
          </article>
          <article
            className="rounded-md border border-l-4 bg-white p-5"
            style={{ borderColor: LINE, borderLeftColor: VERMILION }}
          >
            <p
              className="text-[12px] font-bold uppercase tracking-wide"
              style={{ color: VERMILION, fontFamily: MONO }}
            >
              The fix
            </p>
            <h2
              className="mt-2 text-[20px]"
              style={{ fontFamily: SERIF }}
            >
              One room, one digest, one ✅
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed">
              Each morning the agent posts every open opportunity, earliest
              deadline first — expired ones are left out, never posted as if
              claimable. One ✅ claims an item: one claim, one task card,
              forever. Claiming twice returns the same card.
            </p>
          </article>
          <article
            className="rounded-md border bg-white p-5"
            style={{ borderColor: LINE }}
          >
            <p
              className="text-[12px] font-bold uppercase tracking-wide"
              style={{ color: FADED, fontFamily: MONO }}
            >
              The outcome
            </p>
            <h2
              className="mt-2 text-[20px]"
              style={{ fontFamily: SERIF }}
            >
              The day closes with a recap, not a surprise
            </h2>
            <p className="mt-2 text-[14px] leading-relaxed">
              At day&rsquo;s end the agent posts the summary — claimed, still
              open, expired — and pings the owners of anything due within 48
              hours. Nothing slips quietly.
            </p>
          </article>
        </section>

        {/* The built-in demo data */}
        <section aria-label="The built-in demo data" className="mt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-[24px]" style={{ fontFamily: SERIF }}>
              Inside the room: the demo data
            </h2>
            <span
              className="rounded-full px-2.5 py-1 text-[12px] font-bold tracking-wide text-white"
              style={{ background: VERMILION }}
            >
              DEMO DATA
            </span>
          </div>
          <p
            className="mt-1 text-[14px]"
            style={{ color: FADED }}
          >
            This is the exact sample the app seeds when you press “Seed demo
            data” — four opportunities, three open and one expired on purpose.
          </p>
          <div className="landing-sample mt-4 rounded-md border bg-white p-5" style={{ borderColor: LINE }}>
            <p
              className="text-[12px] font-semibold uppercase tracking-wide"
              style={{ color: VERMILION }}
            >
              Digest Room agent — Morning digest
            </p>
            <p
              className="mt-1 text-[12px]"
              style={{ color: FADED, fontFamily: MONO }}
            >
              React ✅ on an item to claim it. The agent prepares; humans
              register, submit, and pay — never the agent.
            </p>
            <ol className="mt-4 space-y-3">
              {DEMO_ITEMS.map((item, i) => (
                <li
                  key={item.title}
                  className="rounded-md border p-4"
                  style={{
                    borderColor: LINE,
                    opacity: item.state === "expired" ? 0.65 : 1,
                  }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-[15px] font-semibold">
                      {i + 1}. {item.title}
                    </p>
                    <span
                      className="rounded-full px-2 py-0.5 text-[12px] font-bold"
                      style={{
                        background: "#FBF3DC",
                        color: "#9A6B00",
                      }}
                    >
                      {item.state === "expired"
                        ? "DEMO · EXPIRED ON PURPOSE"
                        : "DEMO · SEEDED OPEN"}
                    </span>
                  </div>
                  <p
                    className="mt-1 text-[13px]"
                    style={{ fontFamily: MONO, color: FADED }}
                  >
                    Deadline: {item.deadline} | Prize: {item.prize}
                  </p>
                  <p className="mt-1 text-[13px]">Fit: {item.fitNote}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-[12px]" style={{ color: FADED }}>
              Expired items are left out of the posted digest — they are never
              presented as claimable, and they can never be claimed.
            </p>
          </div>
        </section>

        {/* Judge path */}
        <section aria-label="How to see it work" className="mt-10">
          <h2 className="text-[24px]" style={{ fontFamily: SERIF }}>
            See it work — the whole loop, solo
          </h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2">
            {JUDGE_STEPS.map((step, i) => (
              <li
                key={step.title}
                className="rounded-md border bg-white p-5"
                style={{ borderColor: LINE }}
              >
                <p
                  className="text-[12px] font-bold"
                  style={{ color: VERMILION, fontFamily: MONO }}
                >
                  STEP {i + 1}
                </p>
                <h3 className="mt-1 text-[17px] font-semibold">
                  {step.title}
                </h3>
                <p className="mt-1 text-[14px] leading-relaxed">{step.body}</p>
              </li>
            ))}
          </ol>
          <CtaRow />
        </section>

        {/* Counted results */}
        <section aria-label="What is in the app" className="mt-10">
          <h2 className="text-[24px]" style={{ fontFamily: SERIF }}>
            What&rsquo;s actually in the app
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {RESULTS.map((r) => (
              <article
                key={r.label}
                className="rounded-md border bg-white p-4"
                style={{ borderColor: LINE }}
              >
                <p className="text-[28px] font-bold leading-none">
                  {r.count}
                  <span
                    className="ml-2 text-[14px] font-semibold"
                    style={{ color: FADED }}
                  >
                    {r.label}
                  </span>
                </p>
                <p
                  className="mt-2 text-[13px] leading-relaxed"
                  style={{ color: FADED }}
                >
                  {r.body}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Honest limits */}
        <section
          aria-label="Honest limits"
          className="mt-10 rounded-md border-l-4 bg-white p-5"
          style={{ borderColor: LINE, borderLeftColor: INK }}
        >
          <h2 className="text-[24px]" style={{ fontFamily: SERIF }}>
            Honest limits
          </h2>
          <ul className="mt-3 space-y-3">
            {LIMITS.map((limit) => (
              <li key={limit.title} className="text-[14px] leading-relaxed">
                <strong>{limit.title}</strong> {limit.body}
              </li>
            ))}
          </ul>
        </section>

        <footer
          className="mt-10 border-t pt-4 text-[12px]"
          style={{ borderColor: LINE, color: FADED }}
        >
          Digest Room Agent — free &amp; open source. The agent prepares;
          humans register, submit, and pay.{" "}
          <a
            href={GITHUB_HREF}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4"
          >
            Source on GitHub
          </a>
          .
        </footer>
      </main>
    </div>
  );
}
