'use client';

import { ArrowDown, Download, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { personalInfo } from '@/lib/data';

interface HeroSectionProps {
  onDownloadCV: () => void;
}

export function HeroSection({ onDownloadCV }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-slate-50/30" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          <Badge variant="secondary" className="mb-4 text-sm px-4 py-2">
            {personalInfo.fellowshipBadge}
          </Badge>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
            {personalInfo.name}
          </h1>

          <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-light text-balance">
            {personalInfo.title}
          </p>

          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
            {personalInfo.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button size="lg" onClick={onDownloadCV} className="gap-2">
              <Download className="h-5 w-5" />
              Download CV
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('#projects')}
              className="gap-2"
            >
              View Research Projects
            </Button>
            <Button
              size="lg"
              variant="ghost"
              onClick={() => scrollToSection('#contact')}
              className="gap-2"
            >
              <Mail className="h-5 w-5" />
              Contact
            </Button>
          </div>

          <div className="pt-12">
            <button
              onClick={() => scrollToSection('#research')}
              className="text-muted-foreground hover:text-primary transition-colors animate-bounce"
              aria-label="Scroll to research section"
            >
              <ArrowDown className="h-6 w-6 mx-auto" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200/40 to-transparent" />
    </section>
  );
}
