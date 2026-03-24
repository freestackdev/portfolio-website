import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPublicationBySlug, publications } from '@/lib/publications-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ArticleContent } from '@/components/ArticleContent';
import { ArticleShare } from '@/components/ArticleShare';

export async function generateStaticParams() {
  return publications.map((pub) => ({
    slug: pub.slug,
  }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = getPublicationBySlug(params.slug);

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: `${article.title} | Akshay Mulgavkar`,
    description: article.summary,
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getPublicationBySlug(params.slug);

  if (!article) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <article className="pt-24 pb-20">
        {/* Hero section */}
        <div className="relative overflow-hidden border-b bg-gradient-to-b from-muted/40 via-muted/20 to-background">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.08),transparent)]" />
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="max-w-3xl">
              <Link href="/publications">
                <Button variant="ghost" size="sm" className="mb-6 gap-2 text-muted-foreground hover:text-foreground -ml-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to Publications
                </Button>
              </Link>

              <div className="flex flex-wrap gap-2 mb-6">
                {article.tags.map(tag => (
                  <Badge key={tag} variant="secondary" className="font-medium">
                    {tag}
                  </Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-balance mb-6 leading-[1.15]">
                {article.title}
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8 max-w-2xl">
                {article.summary}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                <span className="font-semibold text-foreground">{article.author}</span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  {new Date(article.date).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
                <span className="flex items-center gap-1.5 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  {article.readTime}
                </span>
                <div className="flex-1" />
                <ArticleShare title={article.title} />
              </div>
            </div>
          </div>
        </div>

        {/* Article body */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-xl border bg-card/50 shadow-sm p-6 sm:p-8 lg:p-10">
              <ArticleContent content={article.content} />
            </div>

            <footer className="mt-12 pt-8 border-t">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <Link href="/publications">
                  <Button variant="outline" size="lg" className="gap-2">
                    <ArrowLeft className="h-4 w-4" />
                    All Articles
                  </Button>
                </Link>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">Share:</span>
                  <ArticleShare title={article.title} />
                </div>
              </div>
            </footer>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}
