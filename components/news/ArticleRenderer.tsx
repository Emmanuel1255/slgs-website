export function ArticleRenderer({ html }: { html: string }) {
  return (
    <div
      className="prose prose-lg max-w-none
        [&>p]:text-[var(--text-secondary)] [&>p]:leading-[1.8] [&>p]:mb-5
        [&>h2]:font-[var(--font-display)] [&>h2]:text-[var(--text-primary)] [&>h2]:text-[28px] [&>h2]:font-bold [&>h2]:mt-10 [&>h2]:mb-4
        [&>h3]:font-[var(--font-display)] [&>h3]:text-[var(--text-primary)] [&>h3]:text-[22px] [&>h3]:font-bold [&>h3]:mt-8 [&>h3]:mb-3
        [&>ul]:text-[var(--text-secondary)] [&>ul]:pl-6 [&>ul]:mb-5 [&>ul>li]:mb-2
        [&>ol]:text-[var(--text-secondary)] [&>ol]:pl-6 [&>ol]:mb-5 [&>ol>li]:mb-2
        [&>blockquote]:border-l-4 [&>blockquote]:border-primary-500 [&>blockquote]:pl-5 [&>blockquote]:italic [&>blockquote]:text-[var(--text-muted)] [&>blockquote]:my-6
        [&>a]:text-primary-500 [&>a]:underline [&>a:hover]:text-primary-600
        [&>img]:rounded-[var(--radius-lg)] [&>img]:w-full [&>img]:my-8"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
