import * as Icons from 'lucide-react';
import { personalInfo, socialLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-2">{personalInfo.name}</h3>
            <p className="text-sm text-muted-foreground">
              {personalInfo.title}
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <a href="#research" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Research Interests
              </a>
              <a href="#projects" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Featured Projects
              </a>
              <a href="#publications" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Publications
              </a>
              <a href="#contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">Connect</h4>
            <div className="flex gap-4 flex-wrap">
              <a
                href={personalInfo.email.includes('@') ? `mailto:${personalInfo.email}` : personalInfo.email}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Email"
              >
                <Icons.Mail className="h-5 w-5" />
              </a>
              {socialLinks.map((link) => {
                const IconComponent = (Icons as any)[link.icon];
                return (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                    aria-label={link.name}
                  >
                    <IconComponent className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground italic text-center">
            {personalInfo.footerStatement}
          </p>
          <p className="text-xs text-muted-foreground text-center mt-4">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
