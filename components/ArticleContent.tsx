'use client';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ArticleContentProps {
  content: string;
}

export function ArticleContent({ content }: ArticleContentProps) {
  return (
    <article
      className="
        prose prose-slate dark:prose-invert max-w-none
        prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground
        prose-h1:text-2xl prose-h1:mb-6 prose-h1:mt-0 prose-h1:pb-4 prose-h1:border-b prose-h1:border-border
        prose-h2:text-xl prose-h2:mb-4 prose-h2:mt-10 prose-h2:text-foreground prose-h2:font-semibold
        prose-h3:text-lg prose-h3:mb-3 prose-h3:mt-6 prose-h3:text-foreground prose-h3:font-semibold
        prose-h4:text-base prose-h4:mb-2 prose-h4:mt-4
        prose-p:leading-[1.8] prose-p:mb-4 prose-p:text-foreground/90
        prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-a:font-medium
        prose-strong:text-foreground prose-strong:font-semibold
        prose-code:text-primary prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-sm prose-code:font-mono prose-code:before:content-[''] prose-code:after:content-['']
        prose-pre:bg-muted prose-pre:border prose-pre:border-border prose-pre:rounded-lg prose-pre:overflow-x-auto prose-pre:my-6
        prose-pre_code:bg-transparent prose-pre_code:p-0 prose-pre_code:border-0
        prose-blockquote:border-l-4 prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:italic prose-blockquote:text-muted-foreground prose-blockquote:my-6
        prose-ul:my-5 prose-ul:list-disc prose-ul:pl-6 prose-ul:space-y-1.5 prose-ul:list-outside
        prose-ol:my-5 prose-ol:list-decimal prose-ol:pl-6 prose-ol:space-y-1.5 prose-ol:list-outside
        prose-li:leading-relaxed prose-li:text-foreground/90 prose-li:pl-2 prose-li:my-1
        prose-hr:my-8 prose-hr:border-border
        prose-img:rounded-lg prose-img:border prose-img:border-border prose-img:shadow-sm
      "
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>
        {content}
      </ReactMarkdown>
    </article>
  );
}
