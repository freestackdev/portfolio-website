'use client';

import { useState, useCallback, useEffect } from 'react';
import { socialImpact } from '@/lib/data';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Heart, Globe, ChevronLeft, ChevronRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from '../ui/carousel';

export function SocialImpactSection() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  const scrollPrev = useCallback(() => api?.scrollPrev(), [api]);
  const scrollNext = useCallback(() => api?.scrollNext(), [api]);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="impact" className="py-24 bg-gradient-to-b from-primary/5 via-background to-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-primary/10 text-primary">
            <Heart className="h-5 w-5" />
            <span className="text-sm font-medium">Impact</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 tracking-tight">
            Social Impact Work
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Partnering with NGOs and community organizations to build digital infrastructure
            that empowers grassroots initiatives and supports vulnerable populations.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Carousel
            opts={{ align: 'start', loop: true }}
            setApi={setApi}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {socialImpact.map((project) => (
                <CarouselItem key={project.id} className="pl-4 basis-full">
                  <Card className="border border-border/80 bg-card shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                    <div className="bg-gradient-to-r from-primary/8 via-primary/5 to-transparent px-6 py-5 border-b">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                          <span className="text-sm text-muted-foreground font-medium">
                            {project.organization}
                          </span>
                        </div>
                        <Badge variant="secondary" className="flex items-center gap-1.5 shrink-0">
                          <Globe className="h-3.5 w-3.5" />
                          {project.region}
                        </Badge>
                      </div>
                    </div>

                    <CardContent className="p-6 sm:p-8 space-y-6">
                      <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                          Project Overview
                        </h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                          Impact & Reach
                        </h4>
                        <ul className="space-y-2.5">
                          {project.impact.map((item, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed pl-5 relative before:content-[''] before:absolute before:left-0 before:top-1.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-primary"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="font-medium">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          <div className="flex items-center justify-center gap-6 mt-8">
            <button
              onClick={scrollPrev}
              aria-label="Previous project"
              className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-border bg-background hover:bg-muted hover:border-primary/30 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <ChevronLeft className="h-6 w-6 text-foreground" />
            </button>

            <div className="flex items-center gap-2">
              {socialImpact.map((_, i) => (
                <button
                  key={i}
                  onClick={() => api?.scrollTo(i)}
                  aria-label={`Go to project ${i + 1}`}
                  className={`h-2 w-2 rounded-full transition-all duration-200 ${
                    i === current
                      ? 'bg-primary w-6'
                      : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={scrollNext}
              aria-label="Next project"
              className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-border bg-background hover:bg-muted hover:border-primary/30 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            >
              <ChevronRight className="h-6 w-6 text-foreground" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
