import { blogs } from "@/lib/blog-data"
import BlogDetailClient from "./blog-detail-client"
import { notFound } from "next/navigation"
import { readFile } from "fs/promises"
import path from "path"
import { slugify } from "@/mdx-components"

/** Reads the post's "## " headings for the table of contents. */
async function getHeadings(slug: string) {
    const source = await readFile(path.join(process.cwd(), "content", `${slug}.mdx`), "utf8")
    return Array.from(source.matchAll(/^##\s+(.+)$/gm), ([, raw]) => {
        const text = raw.trim()
        return { id: slugify(text), text: text.replace(/^\d+\.\s+/, "") }
    })
}

type Params = Promise<{ slug: string }>

export async function generateStaticParams() {
    return blogs.map((blog) => ({
        slug: blog.slug,
    }))
}

export async function generateMetadata({ params }: { params: Params }) {
    const { slug } = await params
    const blog = blogs.find((b) => b.slug === slug)
    if (!blog) return { title: "Blog Not Found" }

    return {
        title: `${blog.title} | FynovaTax Blog`,
        description: blog.excerpt,
    }
}

export default async function BlogDetailPage({ params }: { params: Params }) {
    const { slug } = await params
    const blog = blogs.find((b) => b.slug === slug)

    if (!blog) {
        notFound()
    }

    let MdxContent
    try {
        const mdxModule = await import(`@/content/${slug}.mdx`)
        MdxContent = mdxModule.default
    } catch {
        notFound()
    }

    const headings = await getHeadings(slug)

    return <BlogDetailClient blog={blog} headings={headings} mdxContent={<MdxContent />} />
}
