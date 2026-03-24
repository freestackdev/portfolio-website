import Link from 'next/link';
import { publications, getFeaturedPublications } from '@/lib/publications-data';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { ArrowRight, BookOpen, Clock, Calendar } from 'lucide-react';

export function PublicationsSection() {
  const featuredPubs = getFeaturedPublications().slice(0, 3);

  return (
    <section id="publications" className="py-24 relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-background to-background dark:from-slate-950/30 dark:via-background dark:to-background" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary">
            <BookOpen className="h-5 w-5" />
            <span className="text-sm font-medium">Research & Insights</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
            Latest thinking
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            AI infrastructure, sustainable computing, and digital public goods—practical insights from building at scale.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8 mb-12">
          {featuredPubs.map((pub) => (
            <article
              key={pub.id}
              className="group relative rounded-2xl border border-border/60 bg-card/50 backdrop-blur-sm p-6 sm:p-8 transition-all duration-300 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="flex flex-col gap-6">
                <div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {pub.tags.slice(0, 3).map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs font-medium">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold mb-2 leading-tight group-hover:text-primary transition-colors">
                    {pub.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed line-clamp-2">
                    {pub.summary}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="h-4 w-4" />
                      {new Date(pub.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-4 w-4" />
                      {pub.readTime}
                    </span>
                  </div>

                  <Button
                    variant="default"
                    size="sm"
                    className="gap-2 rounded-full px-5 font-medium shadow-sm hover:shadow-md transition-all group"
                    asChild
                  >
                    <Link href={`/publications/${pub.slug}`} className="inline-flex items-center">
                      Read article
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center">
          <Link href="/publications">
            <Button variant="outline" size="lg" className="gap-2 rounded-full px-8 group">
              View all {publications.length} articles
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
