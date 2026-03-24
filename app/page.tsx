'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { ResearchSection } from '@/components/sections/ResearchSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { SkillsSection } from '@/components/sections/SkillsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { SocialImpactSection } from '@/components/sections/SocialImpactSection';
import { PublicationsSection } from '@/components/sections/PublicationsSection';
import { EducationSection } from '@/components/sections/EducationSection';
import { EventsSection } from '@/components/sections/EventsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { CVDownloadDialog } from '@/components/CVDownloadDialog';

export default function Home() {
  const [showCVDialog, setShowCVDialog] = useState(false);

  return (
    <>
      <Navigation />
      <main>
        <HeroSection onDownloadCV={() => setShowCVDialog(true)} />
        <ResearchSection />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsSection />
        <SocialImpactSection />
        <PublicationsSection />
        <EventsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
      <CVDownloadDialog open={showCVDialog} onOpenChange={setShowCVDialog} />
    </>
  );
}
