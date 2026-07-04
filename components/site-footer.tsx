import Link from "next/link"
import { Mail, Globe, MessageCircle } from "lucide-react"
import { Logo } from "@/components/logo"

const columns = [
  {
    title: "Product",
    links: [
      { href: "/product", label: "How it works" },
      { href: "/#features", label: "Features" },
      { href: "/#channels", label: "Channels" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/contact", label: "Contact" },
      { href: "https://slack-storm-oauth-production.up.railway.app/slack/install", label: "Request access" },
      { href: "/contact", label: "Support" },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="border-t border-border/70 bg-card/30">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Structured, auditable state from your team channels. State, not prose — every fact cites the message that
              supports it.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href="mailto:hello@claritxt.com"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label="Email ClariTxt"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://github.com"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label="ClariTxt on GitHub"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href="https://twitter.com"
                className="grid h-9 w-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:text-foreground"
                aria-label="ClariTxt on X"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-medium text-foreground">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-medium text-foreground">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li>hello@claritxt.com</li>
              <li>Hyderabad, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ClariTxt. All rights reserved.</p>
          <p className="font-mono text-xs">state, not prose</p>
        </div>
      </div>
    </footer>
  )
}
