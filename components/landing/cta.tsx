import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SLACK_INSTALL_URL } from "@/lib/config"

export function Cta() {
  return (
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
              maskImage: "radial-gradient(ellipse 70% 80% at 50% 50%, black, transparent)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
              Give every channel a single source of truth
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Add ClariTxt to any channel and watch it turn conversation into a clean, structured, citable record.
              Request access and we&apos;ll get you set up.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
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
          </div>
        </div>
      </div>
    </section>
  )
}
