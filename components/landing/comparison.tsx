import { Check, X } from "lucide-react"

const proseProblems = [
  "Opaque — you can't ask which message says that",
  "Non-monotonic — a re-summary can silently flip a fact",
  "Fragile under threads and late replies",
]

const stateWins = [
  "Auditable — every claim points to its source message",
  "Monotonic — each change is a discrete, traceable operation",
  "Robust — threads and late replies amend the right fact",
]

export function Comparison() {
  return (
    <section className="border-b border-border/70 bg-card/20">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">The core idea</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Structured, not summarized</h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Whether it's an incident, a project, or a support request — ClariTxt maintains a structured record, not a
            free-text summary. That single difference is what makes the output trustworthy and traceable.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-background/40 p-6">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-destructive/15 text-destructive">
                <X className="h-4 w-4" />
              </span>
              <h3 className="font-medium">Prose summaries</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {proseProblems.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-muted-foreground">
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-destructive/70" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-primary/30 bg-primary/[0.04] p-6">
            <div className="flex items-center gap-2">
              <span className="grid h-7 w-7 place-items-center rounded-md bg-primary/15 text-primary">
                <Check className="h-4 w-4" />
              </span>
              <h3 className="font-medium">A structured record with citations</h3>
            </div>
            <ul className="mt-5 space-y-3">
              {stateWins.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-foreground">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
