"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { CheckCircle2, Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const fieldClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors focus:border-ring focus:ring-2 focus:ring-ring/30"

const topics = ["Request access", "Pricing & plans", "Partnership", "Support", "Something else"]

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-primary/30 bg-primary/[0.04] p-10 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-primary/15 text-primary">
          <CheckCircle2 className="h-6 w-6" />
        </span>
        <h3 className="mt-4 text-lg font-medium">Thanks — we&apos;ll be in touch</h3>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          Your message is on its way to the ClariTxt team. We typically respond within one business day.
        </p>
        <Button variant="outline" className="mt-6" onClick={() => setSubmitted(false)}>
          Send another message
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card/40 p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
            Name
          </label>
          <input id="name" name="name" required placeholder="Ada Lovelace" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
            Work email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="ada@company.com"
            className={fieldClass}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="mb-1.5 block text-sm font-medium">
            Company
          </label>
          <input id="company" name="company" placeholder="Acme Inc." className={fieldClass} />
        </div>
        <div>
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium">
            Topic
          </label>
          <select id="topic" name="topic" defaultValue={topics[0]} className={fieldClass}>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your channels and what you'd like ClariTxt to track."
          className={`${fieldClass} resize-y`}
        />
      </div>

      <Button type="submit" size="lg" className="mt-6 w-full sm:w-auto">
        Send message
        <Send className="h-4 w-4" />
      </Button>
    </form>
  )
}
