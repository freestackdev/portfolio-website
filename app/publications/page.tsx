'use client';

import { useState } from 'react';
import Link from 'next/link';
import { publications, getAllTags } from '@/lib/publications-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowRight, Filter } from 'lucide-react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';

export default function PublicationsPage() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const allTags = getAllTags();

  const filteredPublications = selectedTag
    ? publications.filter(pub => pub.tags.includes(selectedTag))
    : publications;

  const featuredArticles = publications.filter(pub => pub.featured);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl sm:text-6xl font-bold mb-6">
              Research & Insights
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Exploring the intersection of artificial intelligence, sustainable infrastructure, and digital public goods.
              Practical insights from building systems at scale across the Asia-Pacific region.
            </p>
          </div>

          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Filter by Topic
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedTag === null ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSelectedTag(null)}
                className="rounded-full"
              >
                All Articles
              </Button>
              {allTags.map(tag => (
                <Button
                  key={tag}
                  variant={selectedTag === tag ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTag(tag)}
                  className="rounded-full"
                >
                  {tag}
                </Button>
              ))}
            </div>
          </div>

          {selectedTag === null && featuredArticles.length > 0 && (
            <div className="mb-16">
              <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredArticles.slice(0, 2).map(article => (
                  <Link
                    key={article.id}
                    href={`/publications/${article.slug}`}
                    className="group"
                  >
                    <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-xl overflow-hidden">
                      <div className="aspect-[2/1] bg-gradient-to-br from-blue-50 via-slate-50 to-white relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-white/90 to-transparent" />
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex flex-wrap gap-2 mb-3">
                            {article.tags.slice(0, 2).map(tag => (
                              <Badge key={tag} variant="secondary" className="bg-background/80 backdrop-blur">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                          <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors">
                            {article.title}
                          </h3>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <p className="text-muted-foreground mb-4 line-clamp-3">
                          {article.summary}
                        </p>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {new Date(article.date).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric'
                              })}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {article.readTime}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm group-hover:shadow-md transition-all">
                            Read article
                            <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-6">
            <h2 className="text-2xl font-bold">
              {selectedTag ? `Articles about ${selectedTag}` : 'All Articles'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPublications.map(article => (
                <Link
                  key={article.id}
                  href={`/publications/${article.slug}`}
                  className="group"
                >
                  <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
                    <CardHeader>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {article.tags.slice(0, 2).map(tag => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle className="text-xl group-hover:text-primary transition-colors line-clamp-2">
                        {article.title}
                      </CardTitle>
                      <CardDescription className="line-clamp-3">
                        {article.summary}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(article.date).toLocaleDateString('en-US', {
                              month: 'short',
                              year: 'numeric'
                            })}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {article.readTime}
                          </span>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          Read
                          <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {filteredPublications.length === 0 && (
              <div className="text-center py-16">
                <p className="text-lg text-muted-foreground">
                  No articles found for this topic.
                </p>
                <Button
                  variant="outline"
                  onClick={() => setSelectedTag(null)}
                  className="mt-4"
                >
                  View All Articles
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
