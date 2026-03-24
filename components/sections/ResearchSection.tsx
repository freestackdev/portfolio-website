'use client';

import { researchInterests, personalInfo } from '@/lib/data';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import * as Icons from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export function ResearchSection() {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => new Set(prev).add(index));
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section id="research" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Research Focus: {personalInfo.researchFocus}
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Research Interests
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-6">
            Exploring critical intersections of artificial intelligence, sustainability, and digital infrastructure
            to build inclusive and environmentally responsible technological systems.
          </p>
          <Link href="/research">
            <Button variant="outline" size="sm">
              View Research Interests
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {researchInterests.map((interest, index) => {
            const IconComponent = (Icons as any)[interest.icon] || Icons.Circle;

            return (
              <div
                key={interest.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`transition-all duration-700 ${
                  visibleCards.has(index)
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <Card className="h-full card-hover border-2 hover:border-primary/50 transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          {interest.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {interest.description}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
