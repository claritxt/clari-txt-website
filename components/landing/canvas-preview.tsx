import { Link2 } from "lucide-react"

function Cite({ label }: { label: string }) {
  return (
    <span className="ml-1 inline-flex items-center gap-0.5 rounded bg-primary/10 px-1.5 py-0.5 align-middle font-mono text-[10px] text-primary">
      <Link2 className="h-2.5 w-2.5" />
      {label}
    </span>
  )
}

export function CanvasPreview() {
  return (
    <div className="rounded-xl border border-border bg-card shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-warning/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-xs text-muted-foreground">#incidents · canvas</span>
      </div>

      <div className="space-y-5 p-5 text-sm">
        <div className="flex items-center justify-between gap-3">
          <h3 className="font-semibold">Incident: checkout latency</h3>
          <span className="rounded-md bg-destructive/15 px-2 py-0.5 font-mono text-xs text-destructive">SEV-1</span>
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
          <div>
            <dt className="text-muted-foreground">Status</dt>
            <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-warning">
              <span className="h-1.5 w-1.5 rounded-full bg-warning" /> Mitigating
              <Cite label="14:22" />
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Commander</dt>
            <dd className="mt-1 font-medium">@dana<Cite label="14:08" /></dd>
          </div>
        </dl>

        <div>
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">Timeline</p>
          <ul className="mt-2 space-y-2">
            {[
              { t: "14:08", d: "Incident declared, error rate at 12%" },
              { t: "14:15", d: "Rolled back deploy a1f9c2" },
              { t: "14:22", d: "Error rate recovering, status → mitigating" },
            ].map((e) => (
              <li key={e.t} className="flex gap-3 border-l border-border pl-3">
                <span className="font-mono text-[11px] text-primary">{e.t}</span>
                <span className="text-muted-foreground">
                  {e.d}
                  <Cite label="src" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-background/50 p-3">
          <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">Root cause</p>
          <p className="mt-1.5 text-xs text-foreground">
            Connection pool exhausted by retry storm from payments service.
            <Cite label="14:31" />
          </p>
        </div>
      </div>
    </div>
  )
}
