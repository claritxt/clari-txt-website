import { ShieldCheck, GitBranch, Lock, Clock, RefreshCw, Workflow } from "lucide-react"

const features = [
  {
    icon: ShieldCheck,
    title: "Provenance built in",
    desc: "Every fact in the canvas links back to the exact message it came from — so you always know why the state says what it says.",
  },
  {
    icon: GitBranch,
    title: "Threads handled correctly",
    desc: "Replies land in the right place every time — updates, assignments, and decisions always attach to the correct item.",
  },
  {
    icon: Clock,
    title: "Late replies are first-class",
    desc: "A reply that arrives hours later updates the right point in the record, keeping history accurate without silent rewrites.",
  },
  {
    icon: Lock,
    title: "Closed items stay closed",
    desc: "Once an item is marked done or resolved, stray follow-up messages won't accidentally reopen it — they're captured as post-close notes.",
  },
  {
    icon: RefreshCw,
    title: "Always reliable",
    desc: "If a message is deleted or a connection is interrupted, all previously recorded facts remain intact and visible.",
  },
  {
    icon: Workflow,
    title: "Channels stay independent",
    desc: "Each channel processes independently — activity in a busy channel never slows down a quieter one.",
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-b border-border/70 bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Why it holds up</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            Works across every type of channel
          </h2>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="bg-background p-6">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-medium">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
