"use client"

import { motion, useScroll, useSpring } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Clock } from "lucide-react"
import { Footer } from "@/components/footer"
import { LogoMark } from "@/components/logo"
import { TableOfContents, type TocHeading } from "@/components/blog/table-of-contents"
import { ShareButtons } from "@/components/blog/share-buttons"
import { Blog, categoryColors, blogs } from "@/lib/blog-data"
import { ReactNode } from "react"

const BOOK_A_CALL_URL = "https://cal.com/sripathi-vamshi-yadav-cvquju/30min"
const ARTICLE_ID = "article-body"

const fadeUp = {
    initial: { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
}

export default function BlogDetailClient({
    blog,
    headings,
    mdxContent,
}: {
    blog: Blog
    headings: TocHeading[]
    mdxContent: ReactNode
}) {
    const relatedBlogs = blogs.filter((b) => b.id !== blog.id).slice(0, 3)
    const { scrollYProgress } = useScroll()
    const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })
    const categoryClass = categoryColors[blog.category] || "bg-muted text-foreground"

    return (
        <>
            {/* Reading progress */}
            <motion.div
                aria-hidden="true"
                style={{ scaleX: progress }}
                className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-primary"
            />

            <main className="min-h-screen bg-background">
                {/* Header */}
                <header className="pt-10 pb-10 sm:pt-14">
                    <motion.div
                        {...fadeUp}
                        transition={{ duration: 0.5 }}
                        className="mx-auto max-w-3xl px-6 text-center lg:px-8"
                    >
                        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
                            <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
                            <ChevronRight className="size-3.5" aria-hidden="true" />
                            <Link href="/blogs" className="transition-colors hover:text-foreground">Blog</Link>
                            <ChevronRight className="size-3.5" aria-hidden="true" />
                            <span className="text-foreground">{blog.category}</span>
                        </nav>

                        <span className={`mt-8 inline-block rounded-full px-3 py-1 text-xs font-semibold ${categoryClass}`}>
                            {blog.category}
                        </span>

                        <h1 className="mt-5 text-balance text-4xl leading-[1.15] text-foreground sm:text-5xl">
                            {blog.title}
                        </h1>

                        <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
                            {blog.excerpt}
                        </p>

                        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-2.5">
                                <LogoMark className="size-8" />
                                <span className="font-semibold text-foreground">FynovaTax Team</span>
                            </span>
                            <span className="hidden h-4 w-px bg-border sm:block" aria-hidden="true" />
                            <span className="flex items-center gap-1.5">
                                <CalendarDays className="size-4" aria-hidden="true" />
                                {blog.date}
                            </span>
                            <span className="flex items-center gap-1.5">
                                <Clock className="size-4" aria-hidden="true" />
                                {blog.readTime}
                            </span>
                        </div>
                    </motion.div>
                </header>

                {/* Cover image */}
                {blog.image && (
                    <motion.div
                        {...fadeUp}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="mx-auto max-w-page px-6 lg:px-8"
                    >
                        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted sm:aspect-[21/9]">
                            <Image
                                src={blog.image}
                                alt={blog.title}
                                fill
                                sizes="(min-width: 1200px) 1200px, 100vw"
                                className="object-cover"
                                priority
                            />
                        </div>
                    </motion.div>
                )}

                {/* Body: table of contents · article · sidebar */}
                <div className="mx-auto max-w-page px-6 py-14 sm:py-20 lg:px-8">
                    <div className="grid gap-12 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[200px_minmax(0,1fr)_260px] xl:gap-16">
                        <aside className="hidden lg:block">
                            <div className="sticky top-28">
                                <TableOfContents headings={headings} />
                            </div>
                        </aside>

                        <div className="mx-auto w-full max-w-[680px]">
                            <motion.article
                                id={ARTICLE_ID}
                                {...fadeUp}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                {mdxContent}
                            </motion.article>

                            {/* Share + back */}
                            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                                <Link
                                    href="/blogs"
                                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    <ArrowLeft className="size-4" />
                                    All articles
                                </Link>
                                <div className="flex items-center gap-3">
                                    <span className="text-sm text-muted-foreground">Share</span>
                                    <ShareButtons title={blog.title} />
                                </div>
                            </div>
                        </div>

                        <aside className="hidden xl:block">
                            <div className="sticky top-28 rounded-2xl border border-border bg-card p-6">
                                <LogoMark className="size-10" />
                                <p className="mt-4 text-lg font-semibold leading-snug text-foreground">
                                    Get your taxes right the first time
                                </p>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                    Talk to an IRS Enrolled Agent about your return. No obligation.
                                </p>
                                <Link
                                    href="/contact-us"
                                    className="mt-5 flex h-10 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                                >
                                    Schedule a consultation
                                </Link>
                                <a
                                    href={BOOK_A_CALL_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-2 flex h-10 items-center justify-center gap-1.5 rounded-lg border border-border text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                                >
                                    Book a call
                                    <ArrowUpRight className="size-4" />
                                </a>
                            </div>
                        </aside>
                    </div>
                </div>

                {/* CTA */}
                <section className="mx-auto max-w-page px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 sm:px-12 sm:py-14">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-primary-foreground/5"
                        />
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -bottom-32 right-24 size-72 rounded-full bg-primary-foreground/5"
                        />
                        <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                            <div className="max-w-xl">
                                <h2 className="text-3xl leading-tight text-primary-foreground">
                                    Need expert tax guidance?
                                </h2>
                                <p className="mt-3 text-primary-foreground/75">
                                    Our team is ready to help with personalized tax solutions for you
                                    and your business.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href="/contact-us"
                                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary-foreground px-6 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
                                >
                                    Schedule consultation
                                    <ArrowRight className="size-4" />
                                </Link>
                                <Link
                                    href="/services"
                                    className="inline-flex h-11 items-center rounded-lg border border-primary-foreground/30 px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                                >
                                    View services
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Related articles */}
                <section className="py-20">
                    <div className="mx-auto max-w-page px-6 lg:px-8">
                        <div className="flex items-end justify-between gap-4">
                            <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
                                Keep reading
                            </h2>
                            <Link
                                href="/blogs"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                            >
                                All articles
                                <ArrowRight className="size-4" />
                            </Link>
                        </div>
                        <div className={`mt-8 grid gap-6 sm:grid-cols-2 ${relatedBlogs.length >= 3 ? "lg:grid-cols-3" : ""}`}>
                            {relatedBlogs.map((related) => (
                                <Link
                                    key={related.id}
                                    href={`/blogs/${related.slug}`}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:shadow-lg"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                                        {related.image ? (
                                            <Image
                                                src={related.image}
                                                alt={related.title}
                                                fill
                                                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                        ) : (
                                            <div className={`h-full w-full bg-gradient-to-br ${related.gradient}`} />
                                        )}
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                            <span className={`rounded-full px-2.5 py-0.5 font-semibold ${categoryColors[related.category] || "bg-muted text-foreground"}`}>
                                                {related.category}
                                            </span>
                                            <span>{related.readTime}</span>
                                        </div>
                                        <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                                            {related.title}
                                        </h3>
                                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                                            {related.excerpt}
                                        </p>
                                        <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary">
                                            Read article
                                            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
