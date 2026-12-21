import type { MDXComponents } from "mdx/types"
import { isValidElement, type ReactNode } from "react"
import { Lightbulb } from "lucide-react"

function textOf(node: ReactNode): string {
    if (node == null || typeof node === "boolean") return ""
    if (typeof node === "string" || typeof node === "number") return String(node)
    if (Array.isArray(node)) return node.map(textOf).join("")
    if (isValidElement<{ children?: ReactNode }>(node)) return textOf(node.props.children)
    return ""
}

export function slugify(text: string): string {
    return text
        .toLowerCase()
        .replace(/^\d+\.\s+/, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
    return {
        h1: ({ children }) => (
            <h1 className="mt-12 mb-4 text-3xl font-semibold text-foreground">
                {children}
            </h1>
        ),
        h2: ({ children }) => {
            const text = textOf(children)
            const id = slugify(text)
            const numbered = text.match(/^(\d+)\.\s+(.*)$/)
            return (
                <h2
                    id={id}
                    className="group mt-14 mb-4 flex scroll-mt-28 items-start gap-4 text-2xl font-semibold leading-snug text-foreground first:mt-0"
                >
                    {numbered ? (
                        <>
                            <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-base font-semibold text-primary">
                                {numbered[1]}
                            </span>
                            <span>{numbered[2]}</span>
                        </>
                    ) : (
                        <span>{children}</span>
                    )}
                </h2>
            )
        },
        h3: ({ children }) => (
            <h3 className="mt-10 mb-3 text-xl font-semibold text-foreground">
                {children}
            </h3>
        ),
        p: ({ children }) => {
            // "**Tip:** ..." paragraphs render as a highlighted callout.
            const parts = Array.isArray(children) ? children : [children]
            const first = parts[0]
            if (isValidElement<{ children?: ReactNode }>(first) && textOf(first.props.children).trim() === "Tip:") {
                return (
                    <aside className="my-6 flex gap-3 rounded-xl border border-primary/15 bg-primary/5 p-5">
                        <Lightbulb className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                        <p className="text-[15px] leading-relaxed text-foreground">
                            <span className="font-semibold text-primary">Tip </span>
                            {parts.slice(1)}
                        </p>
                    </aside>
                )
            }
            return (
                <p className="mb-5 text-[17px] leading-[1.8] text-muted-foreground">{children}</p>
            )
        },
        ul: ({ children }) => (
            <ul className="mb-6 ml-6 list-disc space-y-2 text-[17px] leading-[1.8] text-muted-foreground marker:text-primary">
                {children}
            </ul>
        ),
        ol: ({ children }) => (
            <ol className="mb-6 ml-6 list-decimal space-y-2 text-[17px] leading-[1.8] text-muted-foreground marker:text-primary">
                {children}
            </ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
        ),
        hr: () => <hr className="my-12 border-border" />,
        blockquote: ({ children }) => (
            <blockquote className="my-8 border-l-2 border-primary pl-5 text-lg leading-relaxed text-foreground">
                {children}
            </blockquote>
        ),
        table: ({ children }) => (
            <div className="my-6 overflow-x-auto">
                <table className="w-full border-collapse text-sm">{children}</table>
            </div>
        ),
        th: ({ children }) => (
            <th className="border border-border bg-muted px-4 py-2 text-left font-semibold text-foreground">
                {children}
            </th>
        ),
        td: ({ children }) => (
            <td className="border border-border px-4 py-2 text-muted-foreground">
                {children}
            </td>
        ),
        a: ({ children, href }) => (
            <a
                href={href}
                className="text-primary underline decoration-primary/30 underline-offset-2 transition-colors hover:decoration-primary"
            >
                {children}
            </a>
        ),
        ...components,
    }
}
