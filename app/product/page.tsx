import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  ClipboardList,
  MessageSquare,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CanvasPreview } from "@/components/landing/canvas-preview";
import { SLACK_INSTALL_URL } from "@/lib/config";

export const metadata: Metadata = {
  title: "How ClariTxt works",
  description:
    "ClariTxt watches your group channels and turns conversation into clean, structured, citable records — for incidents, project tasks, support requests, or any channel that needs a signal from the noise.",
};

const useCases = [
  {
    icon: AlertTriangle,
    title: "Incident channels",
    desc: "Severity, commander, timeline, root cause, and action items — built automatically from what your team says, with every fact traceable to a message.",
  },
  {
    icon: ClipboardList,
    title: "Project task tracking",
    desc: "Decisions, assignments, blockers, and status updates extracted from daily conversation into a live, structured record the whole team can read at a glance.",
  },
  {
    icon: MessageSquare,
    title: "Support request groups",
    desc: "Every request, owner, status change, and resolution captured from group chats — so nothing slips through and the history is always clear.",
  },
];

const benefits = [
  {
    icon: Eye,
    title: "Always current",
    body: "ClariTxt watches the channel continuously. As your team posts updates, the live canvas reflects the latest state — no one has to manually update a doc or dashboard.",
  },
  {
    icon: ShieldCheck,
    title: "Every claim is traceable",
    body: "Each fact in the canvas links back to the exact message it came from. You can always see why the record says what it says — and who said it.",
  },
  {
    icon: RefreshCw,
    title: "Handles real channel chaos",
    body: "Thread replies, late updates, out-of-order messages — ClariTxt handles them correctly so the record stays accurate even when conversations are messy.",
  },
  {
    icon: CheckCircle2,
    title: "Nothing slips through",
    body: "Owners, statuses, key decisions, and action items are all tracked. Once an item is closed, it stays closed — no accidental rewrites from stray messages.",
  },
];

export default function ProductPage() {
  return (
    <>
      {/* Intro */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              How it works
            </p>
            <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
              Any channel. Any workflow. Always a clean record.
            </h1>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              ClariTxt reads your group channels, understands what your team is
              saying, and maintains a live structured record in a canvas —
              automatically. No forms to fill out. No dashboards to update. The
              signal builds itself from the noise.
            </p>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="border-b border-border/70 bg-card/20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Use cases
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Works for any channel with a job to do
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              The same engine works across channel types — only the structure of
              the record changes. If your team coordinates work in a group
              channel, ClariTxt can turn that conversation into a clean signal.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {useCases.map((u) => (
              <div
                key={u.title}
                className="flex flex-col rounded-xl border border-border bg-background/40 p-6"
              >
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <u.icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-medium">{u.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {u.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Canvas preview */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-primary">
                What you get
              </p>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                A live canvas that writes itself
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                Pinned to your channel, the canvas always reflects the current
                state — owners, status, key events, and decisions — with every
                fact linked to the message that set it.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Live status and ownership, updated automatically",
                  "Chronological record of key events and decisions",
                  "Every fact linked back to its source message",
                  "Closed items sealed — no accidental rewrites",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <CanvasPreview />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-border/70 bg-card/20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              Why it works
            </p>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for real group channels, not ideal ones
            </h2>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                  <b.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-medium">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {b.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-border/70">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-10 text-center sm:p-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
                maskImage:
                  "radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent)",
              }}
            />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to turn your channels into clear signals?
              </h2>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
                Add ClariTxt to any channel and watch a clean, structured,
                citable record build itself from your team's conversation.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href={SLACK_INSTALL_URL} className="inline-flex items-center gap-2 whitespace-nowrap">
                    Request access
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
