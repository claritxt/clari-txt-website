import { Inbox, Brain, Database, LayoutPanelTop, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Inbox,
    title: "Ingest",
    desc: "Messages from your channel are captured in real time — nothing is missed, no manual setup required.",
  },
  {
    icon: Brain,
    title: "Classify",
    desc: "A language model reads each batch of messages and extracts what matters: roles, status, timeline, root cause.",
  },
  {
    icon: Database,
    title: "Apply",
    desc: "Facts are recorded as discrete, auditable changes — so the history is never silently rewritten.",
  },
  {
    icon: LayoutPanelTop,
    title: "Render",
    desc: "A live canvas in your channel updates automatically, always reflecting the current state of the incident.",
  },
]

export function Pipeline() {
  return (
    <section className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">The pipeline</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            From message to state in four steps
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            The same flow handles a quiet channel and a firehose burst. ClariTxt decides when to process — so you always
            get a complete picture, not a partial snapshot.
          </p>
        </div>

        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="relative rounded-xl border border-border bg-card/40 p-6">
              <div className="flex items-center justify-between">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <step.icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-medium">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
              {i < steps.length - 1 && (
                <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-border lg:block" />
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
