import { Metadata } from 'next';
import { projects } from '@/lib/data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Projects | Akshay Mulgavkar',
  description: 'Portfolio of AI-powered systems, digital infrastructure, and impactful software projects.',
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Link href="/">
            <Button variant="ghost" className="mb-8 gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>

          <div className="mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              All Projects
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
              A comprehensive portfolio of projects spanning AI systems, digital public infrastructure,
              mobile applications, and web platforms. Each project emphasizes real-world impact and
              production-ready solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="flex flex-col border-2 hover:border-primary/50 transition-all card-hover">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="font-bold text-xl leading-tight">
                      {project.title}
                    </h2>
                  </div>
                  <Badge variant="secondary" className="w-fit text-xs">
                    {project.category}
                  </Badge>
                </CardHeader>

                <CardContent className="flex-grow space-y-4">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.longDescription}
                  </p>

                  <div>
                    <h3 className="font-semibold text-sm mb-2">Impact</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {project.impact}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-semibold text-sm mb-2">Technologies</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="flex gap-2">
                  {project.githubUrl && (
                    <Button variant="outline" size="sm" asChild className="flex-1 gap-2">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                  )}
                  {project.demoUrl && (
                    <Button variant="outline" size="sm" asChild className="flex-1 gap-2">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  )}
                </CardFooter>
              </Card>
            ))}
          </div>

          <Card className="mt-12 border-2 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-6 text-center">
              <h2 className="text-xl font-bold mb-2">Interested in Collaboration?</h2>
              <p className="text-muted-foreground mb-4">
                I am always open to working on impactful projects, especially those focused on
                digital public infrastructure, AI for social good, and sustainable technology.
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
