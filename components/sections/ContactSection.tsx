import * as Icons from 'lucide-react';
import { Mail, MessageCircle } from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';
import { Card, CardContent } from '../ui/card';

export function ContactSection() {
  const emailHref = personalInfo.email.includes('@')
    ? `mailto:${personalInfo.email}`
    : personalInfo.email;

  return (
    <section id="contact" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <MessageCircle className="h-6 w-6 text-primary" />
            <h2 className="text-4xl sm:text-5xl font-bold">Contact</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Open to collaborations, research conversations, and opportunities. Reach out by email or connect on social.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          <Card className="border-2">
            <CardContent className="p-8 flex flex-col items-center justify-center text-center h-full gap-4">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <Mail className="h-8 w-8" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-2">Email</h3>
                <a
                  href={emailHref}
                  className="text-primary hover:underline break-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {personalInfo.email}
                </a>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2">
            <CardContent className="p-8 flex flex-col items-center justify-center h-full gap-6">
              <h3 className="font-semibold text-lg">Social</h3>
              <div className="flex flex-wrap gap-6 justify-center">
                {socialLinks.map((link) => {
                  const IconComponent = (Icons as unknown as Record<string, React.ComponentType<{ className?: string }>>)[
                    link.icon
                  ];
                  if (!IconComponent) return null;
                  return (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-primary/5"
                      aria-label={link.name}
                    >
                      <IconComponent className="h-8 w-8" />
                    </a>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
