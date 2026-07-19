import Link from "next/link"
import { ArrowRight, CircleDot } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CanvasPreview } from "@/components/landing/canvas-preview"
import { SLACK_INSTALL_URL } from "@/lib/config"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--foreground) 1px, transparent 1px), linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black, transparent)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground">
            <CircleDot className="h-3.5 w-3.5 text-primary" />
            Live for Slack · Teams, WhatsApp &amp; Discord coming soon
          </div>

          <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Turn channel noise into <span className="text-primary">perfect signals</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            ClariTxt watches your group channels and turns the conversation into a clean, structured record — whether
            you're managing an incident, tracking project tasks, or handling support requests. Every fact points back to
            the exact message that set it.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={SLACK_INSTALL_URL} className="inline-flex items-center gap-2 whitespace-nowrap">
                Request access
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/product">See how it works</Link>
            </Button>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6">
            {[
              { v: "Always on", l: "zero manual updates" },
              { v: "Per-fact", l: "message citations" },
              { v: "~10s", l: "median to canvas" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-mono text-lg font-semibold text-foreground">{s.v}</dt>
                <dd className="mt-1 text-xs leading-snug text-muted-foreground">{s.l}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:pl-6">
          <CanvasPreview />
        </div>
      </div>
    </section>
  )
}
