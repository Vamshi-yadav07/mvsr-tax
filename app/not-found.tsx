import Link from "next/link"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Page not found | FynovaTax",
}

export default function NotFound() {
  return (
    <main>
      <section className="mx-auto flex min-h-[60vh] max-w-page flex-col items-start justify-center px-6 py-24 lg:px-8">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="mt-3 text-4xl leading-tight text-foreground sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
          The page you are looking for doesn&apos;t exist or has moved. Head back home or get in
          touch and we&apos;ll point you in the right direction.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Back to home
          </Link>
          <Link
            href="/contact-us"
            className="inline-flex h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Contact us
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  )
}
