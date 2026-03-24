import { Event } from './types';

/** Local files under public/impact — encode for safe URLs (spaces, colons). */
function impactImage(filename: string): string {
  return `/impact/${encodeURIComponent(filename)}`;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'App Launch Event — Thailand Visit (Community Summit Program)',
    location: 'Thailand',
    date: 'November 2026',
    shortDescription:
      'Community summit and app launch during a Thailand visit, connecting with regional partners and showcasing product impact in the field.',
    detailedDescription:
      'Participated in the Community Summit Program in Thailand alongside an app launch event. Engaged with local communities and partners, presented the product vision and technical roadmap, and joined discussions on scaling digital tools across the region. The visit strengthened cross-border collaboration and gathered feedback for future releases.',
    role: 'Technical Presenter',
    tags: ['Product Launch', 'International Visit', 'Conference'],
    imageUrl: impactImage('App Launch Event - Thailand Visit - Community Summit Program - Nov 2026.jpeg'),
    featured: true,
  },
  {
    id: '2',
    title: 'Guest Lecturer — Converge 3.0 Academia Industry Summit',
    location: 'India',
    date: 'February 2026',
    shortDescription:
      'Delivered a guest lecture at Converge 3.0, bridging academia and industry on building production-ready software and research-driven innovation.',
    detailedDescription:
      'Spoke at the Converge 3.0 Academia Industry Summit as a guest lecturer, sharing practical lessons from industry on architecture, delivery, and emerging tech. The session focused on how academic projects translate into real-world systems and careers in tech. Q&A covered internships, open source, and AI tooling in professional settings.',
    role: 'Speaker',
    tags: ['Seminar', 'Conference'],
    imageUrl: impactImage('Guest Lecturer: converge 3.0 - Academia Industry Summit- Feb 2026.jpeg'),
    featured: true,
  },
  {
    id: '4',
    title: 'Judging Panel — BCA Program',
    location: 'India',
    date: 'January 2026',
    shortDescription:
      'Served on the judging panel for a BCA program event, evaluating student projects on technical merit, innovation, and presentation.',
    detailedDescription:
      'Participated as a judge for a Bachelor of Computer Applications program showcase. Reviewed capstone-style projects across web, mobile, and data themes, provided structured feedback on architecture and demos, and helped recognize standout work. The role supported strengthening ties between industry and undergraduate CS programs.',
    role: 'Panelist',
    tags: ['Conference', 'Workshop'],
    imageUrl: impactImage('Judging Panel - BCA Program - Jan 2026.jpeg'),
    featured: false,
  },
  {
    id: '5',
    title: 'Seminar — Innovative Python Projects Using AI',
    location: 'India',
    date: 'September 2025',
    shortDescription:
      'Led a seminar on using Python to build innovative AI-powered projects, from prototypes to patterns students can ship.',
    detailedDescription:
      'Conducted a seminar on innovative Python projects that incorporate AI—covering libraries, APIs, responsible use of models, and project structure. Walked through example pipelines for data, automation, and small ML apps. Emphasized debugging, testing, and how to present technical work clearly to non-technical stakeholders.',
    role: 'Speaker',
    tags: ['Seminar', 'Workshop'],
    imageUrl: impactImage('Seminar - Innovative Python Projects Using AI - Sept 2025.jpeg'),
    featured: false,
  },
  {
    id: '6',
    title: 'Seminar — Navigating the Web Tech Industry',
    location: 'India',
    date: 'February 2025',
    shortDescription:
      'Seminar for students and early-career developers on navigating careers in web tech: stacks, interviews, and continuous learning.',
    detailedDescription:
      'Presented a seminar on navigating the web technology industry—frontend and backend ecosystems, common interview themes, and how to stay current without burnout. Discussed open source, remote collaboration, and building a public body of work. The session included a roadmap from fundamentals to specialized roles.',
    role: 'Speaker',
    tags: ['Seminar', 'Webinar'],
    imageUrl: impactImage('Seminar - Navigating The Web Tech Industry - Feb 2025.jpeg'),
    featured: false,
  },
  {
    id: '7',
    title: 'Seminar — MES College',
    location: 'Goa, India',
    date: 'April 2025',
    shortDescription:
      'Seminar at MES College with students on technology trends, software careers, and applying classroom concepts to real projects.',
    detailedDescription:
      'Delivered a seminar at MES College focused on practical technology skills and career orientation. Covered how academic foundations map to industry workflows, teamwork in software projects, and resources for self-directed learning. Encouraged students to experiment with small shipped projects and contribute to communities.',
    role: 'Speaker',
    tags: ['Seminar', 'Workshop'],
    imageUrl: impactImage('Seminar - MES College.jpeg'),
    featured: false,
  },
  {
    id: '8',
    title: 'React India Global Event',
    location: 'India',
    date: 'January 2024',
    shortDescription:
      'Participated in React India’s global gathering—sessions on the React ecosystem, performance, and modern full-stack patterns.',
    detailedDescription:
      'Attended the React India Global Event, joining talks and community sessions on React, React Native, and adjacent tooling. Networked with maintainers and product teams, exchanged ideas on performance, server components, and cross-platform delivery. The event reinforced best practices for large-scale front-end codebases.',
    role: 'Attendee',
    tags: ['Conference', 'International Visit'],
    imageUrl: impactImage('React India Global Event - Jan 2024.jpeg'),
    featured: true,
  },
  {
    id: '9',
    title: 'Webinar — AI Adoption Made Fun',
    location: 'Virtual',
    date: 'November 2023',
    shortDescription:
      'Webinar demystifying AI adoption for teams and individuals—practical entry points, guardrails, and hands-on examples.',
    detailedDescription:
      'Hosted a webinar titled “AI Adoption Made Fun,” aimed at making generative AI and automation approachable for developers and managers. Covered safe experimentation, prompt patterns, integrating APIs, and when not to use AI. Included live demos and discussion on bias, privacy, and cost-aware usage.',
    role: 'Speaker',
    tags: ['Webinar', 'Seminar'],
    imageUrl: impactImage('Webinar - AI Adoption Made Fun - Nov 2023.jpeg'),
    featured: false,
  },
  {
    id: '10',
    title: 'Guest Lecturer — Induction Program',
    location: 'India',
    date: 'August 2022',
    shortDescription:
      'Guest lecture during a new-student induction program—orientation to computing, ethics, and what to expect in a tech degree.',
    detailedDescription:
      'Delivered a session for incoming students as part of an induction program. Introduced the landscape of software and data careers, academic habits that scale, and integrity in using online tools and AI. The goal was to set expectations for the program and motivate early project work and peer learning.',
    role: 'Speaker',
    tags: ['Seminar', 'Workshop'],
    imageUrl: impactImage('Guest Lecturer - Induction Program - Aug 2022.jpeg'),
    featured: false,
  },
];
