import { Metadata } from 'next';
import { researchInterests, personalInfo } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import * as Icons from 'lucide-react';

export const metadata: Metadata = {
  title: 'Research Interests | Akshay Mulgavkar',
  description: 'Exploring AI infrastructure, sustainable computing, and digital public infrastructure for inclusive technological development.',
};

export default function ResearchPage() {
  return (
    <main className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Link href="/">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="mb-12">
            <Badge variant="outline" className="mb-4">
              Research Focus: {personalInfo.researchFocus}
            </Badge>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Research Interests
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My research focuses on the intersection of artificial intelligence, sustainability, and digital infrastructure.
              I am particularly interested in how we can build AI systems and digital platforms that are environmentally
              responsible, socially inclusive, and designed to serve communities in the Asia-Pacific region.
            </p>
          </div>

          <div className="space-y-6">
            {researchInterests.map((interest) => {
              const IconComponent = (Icons as any)[interest.icon] || Icons.Circle;

              return (
                <Card key={interest.id} className="border-2">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div className="flex-grow">
                        <h2 className="text-2xl font-bold mb-3">{interest.title}</h2>
                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {interest.description}
                        </p>
                        <div className="bg-muted/50 rounded-lg p-4 border">
                          <h3 className="font-semibold text-sm mb-2">Potential Research Questions</h3>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                              How can we measure and reduce the carbon footprint of AI systems?
                            </li>
                            <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                              What frameworks are needed for sustainable AI development?
                            </li>
                            <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                              How can digital infrastructure support marginalized communities?
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Card className="mt-12 border-2 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-6">
              <h2 className="text-xl font-bold mb-3">Research Collaboration</h2>
              <p className="text-muted-foreground mb-4">
                I am actively seeking research collaborations, particularly in the areas of sustainable AI,
                digital public infrastructure, and technology for social good in the Asia-Pacific region.
              </p>
              <Link href="/#contact">
                <Button>Get in Touch</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
