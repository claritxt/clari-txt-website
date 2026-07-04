const channels = [
  {
    name: "Slack",
    slug: "slack",
    status: "Available now",
    available: true,
    desc: "Live structured state in your Slack workspace with automatic canvas updates.",
  },
  {
    name: "Microsoft Teams",
    slug: "microsoft-teams",
    status: "Coming soon",
    available: false,
    desc: "The same experience brought to Teams channels and tabs.",
  },
  {
    name: "WhatsApp",
    slug: "whatsapp",
    status: "Coming soon",
    available: false,
    desc: "Structured incident tracking for group operations on WhatsApp.",
  },
  {
    name: "Discord",
    slug: "discord",
    status: "Coming soon",
    available: false,
    desc: "Incident state and timelines for Discord communities.",
  },
]

export function Channels() {
  return (
    <section id="channels" className="scroll-mt-16 border-b border-border/70">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-24">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Channels</p>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
            One engine, many collaboration channels
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            ClariTxt works where your team works. Live on Slack today, with more collaboration platforms on the way.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map((c) => (
            <div
              key={c.name}
              className={`flex flex-col rounded-xl border p-6 ${
                c.available ? "border-primary/30 bg-primary/[0.04]" : "border-border bg-card/40"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-background ring-1 ring-border">
                  {/* Brand logo from theSVG.org — review trademark usage */}
                  <img
                    src={`https://cdn.jsdelivr.net/gh/glincker/thesvg@main/public/icons/${c.slug}/default.svg`}
                    alt={`${c.name} logo`}
                    width={22}
                    height={22}
                    className={c.available ? "" : "opacity-60 grayscale"}
                  />
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide ${
                    c.available ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {c.status}
                </span>
              </div>
              <h3 className="mt-4 font-medium">{c.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
