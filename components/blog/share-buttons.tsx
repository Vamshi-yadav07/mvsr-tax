"use client"

import { useState } from "react"
import { Check, Link2, Linkedin, Twitter } from "lucide-react"

const btn =
  "inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/40 hover:text-primary"

export function ShareButtons({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)

  const share = (network: "linkedin" | "x") => {
    const url = encodeURIComponent(window.location.href)
    const text = encodeURIComponent(title)
    const href =
      network === "linkedin"
        ? `https://www.linkedin.com/sharing/share-offsite/?url=${url}`
        : `https://twitter.com/intent/tweet?url=${url}&text=${text}`
    window.open(href, "_blank", "noopener,noreferrer")
  }

  const copy = async () => {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={copy} className={btn} aria-label="Copy link">
        {copied ? <Check className="size-4 text-primary" /> : <Link2 className="size-4" />}
      </button>
      <button type="button" onClick={() => share("linkedin")} className={btn} aria-label="Share on LinkedIn">
        <Linkedin className="size-4" />
      </button>
      <button type="button" onClick={() => share("x")} className={btn} aria-label="Share on X">
        <Twitter className="size-4" />
      </button>
    </div>
  )
}
