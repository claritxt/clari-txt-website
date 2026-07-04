import Link from "next/link"
import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex items-center gap-2.5 font-semibold tracking-tight", className)}
      aria-label="ClariTxt home"
    >
      <span className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
          className="text-primary-foreground"
        >
          <path
            d="M2 4.5h12M2 8h8M2 11.5h5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="12.5" cy="11" r="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      </span>
      <span className="text-base">
        Clari<span className="text-primary">Txt</span>
      </span>
    </Link>
  )
}
