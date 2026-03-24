import { experience } from '@/lib/data';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Briefcase } from 'lucide-react';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Leading development of AI-powered systems and digital infrastructure
            with focus on impact-driven technological solutions.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experience.map((exp) => {
            const startYear = exp.startDate.split('-')[0];
            const endYear = exp.current ? 'Present' : exp.endDate.split('-')[0];

            return (
              <div key={exp.id} className="relative pl-8 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />
                <div className="absolute left-[-8px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background" />

                <Card className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-muted-foreground mb-2">
                          <Briefcase className="h-4 w-4" />
                          <span className="font-medium">{exp.company}</span>
                          <span>•</span>
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      <Badge variant="secondary" className="flex-shrink-0">
                        {startYear} - {endYear}
                      </Badge>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-2">
                          {exp.description.map((desc, i) => (
                            <li key={i} className="text-sm leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                              {desc}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="font-semibold text-sm mb-2 text-muted-foreground uppercase tracking-wide">
                          Notable Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.highlights.map((highlight, i) => (
                            <li key={i} className="text-sm leading-relaxed pl-4 relative before:content-['→'] before:absolute before:left-0 before:text-primary">
                              {highlight}
                            </li>
                          ))}
                        </ul>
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
