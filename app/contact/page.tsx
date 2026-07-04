import type { Metadata } from "next"
import { Mail, MapPin, MessageSquare, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact ClariTxt — Request access & get in touch",
  description:
    "Get in touch with the ClariTxt team to request access, ask about pricing, or talk through your channels. We typically respond within one business day.",
}

const details = [
  { icon: Mail, label: "Email", value: "hello@claritxt.com", href: "mailto:hello@claritxt.com" },
  { icon: MessageSquare, label: "Support", value: "support@claritxt.com", href: "mailto:support@claritxt.com" },
  { icon: MapPin, label: "Location", value: "San Francisco, CA" },
  { icon: Clock, label: "Response time", value: "Within 1 business day" },
]

export default function ContactPage() {
  return (
    <section className="border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Contact</p>
          <h1 className="mt-3 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s bring structure to your channels
          </h1>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Request access, ask about pricing, or tell us about the channels you want ClariTxt to track. We read every
            message.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <ContactForm />

          <div className="space-y-8">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {details.map((d) => (
                <li key={d.label} className="flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <d.icon className="h-4.5 w-4.5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wide text-muted-foreground">{d.label}</p>
                    {d.href ? (
                      <a href={d.href} className="mt-0.5 block text-sm font-medium transition-colors hover:text-primary">
                        {d.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-medium">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="rounded-xl border border-border bg-card/40 p-6">
              <h3 className="font-medium">Already in a pilot?</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Email support directly and reference your workspace ID — we&apos;ll route you to the right person on the
                team.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
