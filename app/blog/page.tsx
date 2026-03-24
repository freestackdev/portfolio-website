import { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Newspaper } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog | Akshay Mulgavkar',
  description: 'Insights on AI systems, software engineering, and technology for social impact.',
};

export default function BlogPage() {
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
            <div className="inline-flex items-center gap-2 mb-4">
              <Newspaper className="h-6 w-6 text-primary" />
              <h1 className="text-4xl sm:text-5xl font-bold">
                Blog
              </h1>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Thoughts on AI systems, sustainable technology, digital infrastructure,
              and the future of software engineering.
            </p>
          </div>

          <Card className="border-2 border-dashed">
            <CardContent className="p-12 text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="p-4 rounded-full bg-muted inline-flex">
                  <Newspaper className="h-12 w-12 text-muted-foreground" />
                </div>
                <h2 className="text-2xl font-bold">Coming Soon</h2>
                <p className="text-muted-foreground">
                  I am currently working on a series of blog posts covering topics such as:
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                    Building sustainable AI infrastructure
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                    Digital public goods in the Asia-Pacific region
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                    Agentic AI workflows in production systems
                  </li>
                  <li className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-primary">
                    Technology for social impact and community health
                  </li>
                </ul>
                <div className="pt-4">
                  <p className="text-sm text-muted-foreground mb-4">
                    In the meantime, check out my published articles:
                  </p>
                  <Link href="/publications">
                    <Button variant="outline">View Publications</Button>
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
