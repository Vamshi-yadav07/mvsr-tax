import { cn } from "@/lib/utils"

/** FynovaTax mark: an "F" with a rising corner arrow. Keep in sync with app/icon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={cn("h-9 w-9 shrink-0", className)}
    >
      <rect width="64" height="64" rx="14" fill="#1f4d3a" />
      <path d="M18 20a2 2 0 0 1 2-2h18v8H27v22h-9z" fill="#ffffff" />
      <path d="M27 31h12v7H27z" fill="#8fd6ad" />
      <path d="M36 12h14v14z" fill="#8fd6ad" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="transition-transform duration-300 group-hover:-rotate-6" />
      <span className="flex items-baseline gap-0.5">
        <span className="font-serif text-2xl tracking-tight text-foreground">
          Fynova
        </span>
        <span className="text-lg font-semibold tracking-tight text-primary">
          Tax
        </span>
      </span>
    </span>
  )
}
