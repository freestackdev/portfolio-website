import { ResearchInterest, Project, Experience, Skill, Publication, Education, SocialImpact, SocialLink } from './types';

export const researchInterests: ResearchInterest[] = [
  {
    id: '1',
    title: 'Sustainable AI Infrastructure',
    description: 'Exploring energy-efficient AI systems and green computing practices to reduce the environmental footprint of machine learning operations.',
    icon: 'Leaf'
  },
  {
    id: '2',
    title: 'Environmental Impact of AI Compute',
    description: 'Researching carbon emissions from AI training and inference, developing frameworks for measuring and optimizing AI sustainability.',
    icon: 'CloudRain'
  },
  {
    id: '3',
    title: 'Digital Public Infrastructure',
    description: 'Building scalable, accessible digital platforms that serve communities and public institutions across diverse geographical contexts.',
    icon: 'Building2'
  },
  {
    id: '4',
    title: 'AI Systems and Agentic Workflows',
    description: 'Designing intelligent agent architectures that autonomously orchestrate complex workflows and decision-making processes.',
    icon: 'Bot'
  },
  {
    id: '5',
    title: 'Data Systems for Social Impact',
    description: 'Creating robust data collection and analytics platforms that empower NGOs and community organizations with actionable insights.',
    icon: 'Heart'
  },
  {
    id: '6',
    title: 'AI for Public Health and Communities',
    description: 'Leveraging AI and data-driven approaches to address public health challenges and strengthen community health systems.',
    icon: 'Stethoscope'
  }
];

export const projects: Project[] = [
  {
    id: '3',
    title: 'iReadify Digital Library',
    description: 'Digital library of children\'s books with diverse characters and cultures—ebooks and audiobooks in many languages with authentic dialects',
    longDescription: 'Developed a digital library platform for children 14 and under, featuring 1,000+ stories and books from authors worldwide. Includes Write & Learn interactive activities and worksheets, progress tracking, and cross-device access. Supports both ebooks and audiobooks in multiple languages with authentic dialects, designed for young learners and educators.',
    impact: '1,000+ diverse stories and books. Multilingual audiobooks and ebooks. Interactive activities, progress tracking, and educator-focused plans. Cross-device access for reading anytime, anywhere.',
    technologies: ['React', 'React Native', 'Node.js', 'PostgreSQL', 'Audiobooks', 'Cross-Platform'],
    category: 'Mobile & Web Platforms',
    featured: true,
    demoUrl: 'https://ireadify.com',
    imageUrl: '/projects/ireadify.jpg'
  },
  {
    id: '4',
    title: 'Believe It',
    description: 'Platform to help people unleash their full potential through goal setting, e-coaching, affirmations, and inspirational content',
    longDescription: 'A platform combining goal setting, daily e-coaching, affirmations, and inspirational content with scientifically proven methods. Features 65+ goal templates, 500+ affirmations and motivational quotes, real-time assessment, and community connections. Helps users achieve goals through positive thinking and self-motivation.',
    impact: '200+ users supported. 250,000+ goals achieved. 500+ affirmations and quotes. Community impact: 5,000+ meals for the needy, 30+ months of orphan sponsorships.',
    technologies: ['React Native', 'iOS', 'Android', 'E-Coaching', 'Goal Setting', 'Push Notifications'],
    category: 'Mobile Applications',
    featured: true,
    demoUrl: 'https://believeit.app',
    imageUrl: '/projects/believeit.jpg'
  },
  {
    id: '5',
    title: 'Global Action for Trans Equality (GATE)',
    description: 'Trans-led international organization advancing justice and equality for trans and gender diverse communities worldwide',
    longDescription: 'Collaboration with GATE, founded in 2009, working across human rights advocacy, health equity, and movement building. Features a Knowledge Portal with news, articles, publications, and event resources. Engages at UN CSW70 and global events including AIDS 2026.',
    impact: 'Community spotlights in Eastern Europe, Central Asia, Latin America, and the Caribbean. Knowledge Portal for trans communities. UN engagement and capacity-building for community-led initiatives.',
    technologies: ['Digital Platforms', 'Knowledge Portal', 'Advocacy', 'Community Building'],
    category: 'Social Impact',
    featured: true,
    demoUrl: 'https://gate.ngo'
  },
  {
    id: '6',
    title: 'APCOM Foundation',
    description: 'Bangkok-based organisation improving health and rights across 35 countries in Asia and the Pacific',
    longDescription: 'Collaboration with APCOM, a not-for-profit representing a network of community-based organisations. Primary focus on HIV and related health issues—sexual health, mental health, drug use—plus human and legal rights. Addresses discrimination, stigma, criminalisation, and exclusion impacting health outcomes.',
    impact: 'HERO Awards recognising equality advocates. Network spanning 35 countries. Strategic framework for HIV, human rights, and legal rights across the region.',
    technologies: ['Community Networks', 'Advocacy', 'HIV Prevention', 'Capacity Building'],
    category: 'Social Impact',
    featured: true,
    demoUrl: 'https://apcom.org'
  },
  {
    id: '7',
    title: 'Game of Falls',
    description: 'Interactive app educating seniors about household fall risks with 50 fun exercises for fall prevention',
    longDescription: 'An interactive app that unfolds through 50 exercises teaching older adults to avoid falls. Features engaging gameplay, home hazard detection, and mental exercises. Helps seniors self-manage and adapt their homes. Accessible from bed, chair, or table.',
    impact: '50 interactive exercises. Reduces hospitalization and injury-related falls. Creates awareness around accident-prone zones. Mental exercises that sharpen the mind.',
    technologies: ['Mobile App', 'Interactive Education', 'Fall Prevention', 'Elderly Health'],
    category: 'Health & Wellness',
    featured: true,
    demoUrl: 'https://gameoffalls.com'
  },
  {
    id: '8',
    title: 'Portable Restroom Trailers',
    description: 'America\'s portable restroom trailer superstore—rental, purchase, and lease-to-own with the Smarter Restrooms mobile app',
    longDescription: 'Portable Restroom Trailers is an Inc. 5000 company offering the largest inventory of ADA-compliant restroom, shower, and solar trailers for events, worksites, and municipalities. Features the Smarter Restrooms App for remote monitoring of tank levels, temperature, power, and water supply. Trusted by Walmart, Costco, Boeing, and government agencies. Made in USA with 15+ years of experience.',
    impact: '#1 in support, lowest cost, and available inventory. Flexible financing and lease-to-own. PRT Mobile App for exclusive quotes and remote trailer monitoring. Serves thousands of businesses, municipalities, and event planners.',
    technologies: ['Mobile App', 'IoT Monitoring', 'E-Commerce', 'Rental & Purchase Platform'],
    category: 'Commercial Platforms',
    featured: true,
    demoUrl: 'https://portablerestroomtrailers.com'
  }
];

export const experience: Experience[] = [
  {
    id: '1',
    role: 'Module Lead – AI Systems Engineer',
    company: 'SJ Innovation',
    location: 'Goa, India',
    startDate: '2018-01',
    endDate: '',
    current: true,
    description: [
      'Lead architecture and development of AI-powered systems integrating large language models and agentic workflows',
      'Design and implement full-stack platforms spanning web and mobile technologies with focus on scalability and performance',
      'Collaborate with international NGOs to build digital public infrastructure serving communities across Asia-Pacific',
      'Drive technical strategy for complex data systems supporting public health and social impact initiatives'
    ],
    highlights: [
      'Architected and deployed AI customer support systems reducing operational costs by 60%',
      'Led development of multi-country digital health platform used by 50+ organizations',
      'Designed agentic AI workflows processing 100,000+ automated tasks monthly',
      'Built mobile applications serving 25,000+ users across iOS and Android platforms'
    ]
  }
];

export const skills: Skill[] = [
  {
    category: 'AI & Machine Learning',
    skills: [
      { name: 'LLM Integration (OpenAI, Claude)', level: 95 },
      { name: 'AI Agents & Agentic Workflows', level: 90 },
      { name: 'Prompt Engineering', level: 90 },
      { name: 'AI Architecture & System Design', level: 85 },
      { name: 'RAG & Vector Databases', level: 85 },
      { name: 'Machine Learning Pipelines', level: 80 }
    ]
  },
  {
    category: 'Research & AI Systems',
    skills: [
      { name: 'AI for Social Impact & Public Health', level: 88 },
      { name: 'Sustainable AI & Carbon-Aware Computing', level: 82 },
      { name: 'Digital Public Infrastructure Research', level: 85 },
      { name: 'Technical Research & Documentation', level: 88 },
      { name: 'Data-Driven Impact Assessment', level: 85 },
      { name: 'AI Ethics & Responsible Deployment', level: 80 }
    ]
  },
  {
    category: 'Frontend Development',
    skills: [
      { name: 'React & Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'State Management (Redux, Zustand)', level: 85 },
      { name: 'Modern UI/UX Practices', level: 85 }
    ]
  },
  {
    category: 'Backend & Infrastructure',
    skills: [
      { name: 'Node.js & Express', level: 90 },
      { name: 'MongoDB & PostgreSQL', level: 85 },
      { name: 'DynamoDB & NoSQL', level: 85 },
      { name: 'RESTful & GraphQL APIs', level: 90 },
      { name: 'AWS & Cloud Architecture', level: 80 },
      { name: 'Microservices Architecture', level: 80 }
    ]
  },
  {
    category: 'Mobile Development',
    skills: [
      { name: 'React Native', level: 90 },
      { name: 'iOS Development', level: 85 },
      { name: 'Android Development', level: 85 },
      { name: 'Offline-First Architecture', level: 85 },
      { name: 'Mobile Performance Optimization', level: 80 }
    ]
  }
];

export const publications: Publication[] = [];

export const education: Education[] = [
  {
    id: '1',
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Goa University',
    location: 'Goa, India',
    startDate: '2015',
    endDate: '2018',
    description: 'Specialized in advanced software engineering, distributed systems, and data structures.'
  },
  {
    id: '2',
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'MES College',
    location: 'Goa, India',
    startDate: '2012',
    endDate: '2015',
    description: 'Foundation in computer science fundamentals, programming paradigms, and database systems.'
  }
];

export const socialImpact: SocialImpact[] = [
  {
    id: '1',
    title: 'Digital Capacity Assessment Platform',
    organization: 'APCOM (Asia Pacific Coalition on Male Sexual Health)',
    description: 'Developed comprehensive digital infrastructure supporting community health organizations working on HIV advocacy and public health initiatives across the Asia-Pacific region.',
    impact: [
      'Deployed across 8 countries including India, Thailand, Philippines, Indonesia, and Vietnam',
      'Supporting 50+ community-based organizations in their data collection and program monitoring',
      'Enabled evidence-based advocacy reaching thousands of community members',
      'Provided real-time analytics dashboards for program directors and stakeholders',
      'Implemented offline-first architecture ensuring data collection in low-connectivity regions'
    ],
    region: 'Asia-Pacific',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS', 'Data Analytics', 'Mobile-First Design'],
    images: [
      '/impact/apcom-1.jpeg',
      '/impact/apcom-2.jpeg'
    ]
  },
  {
    id: '2',
    title: 'Global Action for Trans Equality (GATE)',
    organization: 'GATE',
    description: 'Collaboration with GATE, a trans-led international organization advancing justice and equality for trans and gender diverse communities worldwide through human rights advocacy, health equity, and movement building.',
    impact: [
      'Knowledge Portal providing news, articles, publications, and event resources for trans communities',
      'Community spotlights supporting activists in Eastern Europe, Central Asia, Latin America, and the Caribbean',
      'UN engagement at CSW70 and global events including AIDS 2026',
      'Strategic planning and capacity-building for community-led initiatives'
    ],
    region: 'Global',
    technologies: ['Digital Platforms', 'Knowledge Portal', 'Advocacy', 'Community Building']
  },
  {
    id: '3',
    title: 'Game of Falls',
    organization: 'Game of Falls',
    description: 'Interactive app educating seniors about household fall risks with 50 fun exercises for fall prevention. Helps older adults stay safe, self-manage, and adapt their homes through engaging gameplay and home hazard detection.',
    impact: [
      '50 interactive exercises teaching fall prevention in the home',
      'Reduces chances of hospitalization and injury-related elderly falls',
      'Creates awareness around accident-prone zones and external hazards',
      'Mental exercises that sharpen the mind and support cognitive health',
      'Accessible from bed, chair, or table for limited-mobility users'
    ],
    region: 'Global',
    technologies: ['Mobile App', 'Interactive Education', 'Fall Prevention', 'Elderly Health']
  },
  {
    id: '4',
    title: 'IVolunteer International',
    organization: 'IVolunteer International',
    description: 'Since 2017, IVolunteer International has empowered people to take action in their local communities in real-time. Building a movement for volunteerism bolstered by individuals, with the IVolunteerNow mobile app making it easy to find opportunities, sign up instantly, and filter projects by location, distance, and the 17 Sustainable Development Goals. Individuals and nonprofits can host projects; volunteers can invite friends and contribute to causes they care about.',
    impact: [
      '6,000+ volunteers mobilized worldwide; 200,000+ people exposed to volunteerism',
      '100+ projects posted with real-time volunteer newsfeed and location-based discovery',
      '16+ global strategic alliances; $300,000+ multiplicative economic impact contributed',
      'Democratizing volunteerism—free, public, no membership fees; filter by SDGs',
      'Host a Project: individuals and nonprofits publish projects to connect with local volunteers',
      '180,000+ social media engagements; invite friends via Facebook, Twitter, WhatsApp, iMessage'
    ],
    region: 'Global',
    technologies: ['Mobile App', 'Location-Based Services', 'SDG Filtering', 'Real-Time Feed', 'Volunteer Management']
  },
  {
    id: '5',
    title: 'Believe It App',
    organization: 'Believe It',
    description: 'The ultimate platform pairing goal setting and self-improvement with Islamic values. Built data collection systems for motivation scores and goal-related user data to help individuals achieve life goals—from quitting cigarettes and alcohol to financial milestones like buying a bike, car, flat, or house. Combines positive thinking, self-motivation, and e-coaching with SMART goal frameworks.',
    impact: [
      'Collected motivation and goal-related data from users to personalize e-coaching and track progress',
      'Helped users achieve diverse goals: quitting cigarettes, alcohol, financial targets (bike, car, flat, house), career growth, spiritual development',
      'Motivation Score assessment developed with psychiatrists and certified coaches for real-time motivation tracking',
      '65+ predetermined goals, 500+ affirmations, 500+ quotes—approved by medical professionals and Sheikhs',
      'Connect & Achieve: users with similar goals support each other and exchange ideas',
      'E-coaching delivers accountability and daily recommendations based on goal motivation score'
    ],
    region: 'Global',
    technologies: ['React Native', 'Goal Tracking', 'Motivation Analytics', 'E-Coaching', 'SMART Goals']
  }
];

export const socialLinks: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/akshay-mulgavkar',
    icon: 'Linkedin'
  },
  {
    name: 'GitHub',
    url: 'https://github.com/akshaymulgavkar',
    icon: 'Github'
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/akshay.mulgavker/',
    icon: 'Facebook'
  },
  {
    name: 'Twitter',
    url: 'https://x.com/akshaymulgavkar',
    icon: 'Twitter'
  }
];

export const personalInfo = {
  name: 'Akshay Mulgavkar',
  title: 'AI Systems Engineer | Digital Infrastructure Researcher',
  subtitle: 'Building AI-powered systems, digital public infrastructure, and data-driven platforms across web and mobile technologies.',
  fellowshipBadge: 'Applying for Asia-Pacific Digital Infrastructure Fellowship',
  email: 'akshaykmulgavkar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/akshay-mulgavkar',
  github: 'https://github.com/akshaymulgavkar',
  location: 'Goa, India',
  bio: 'AI Systems Engineer with expertise in building intelligent systems, digital public infrastructure, and data-driven platforms. Passionate about leveraging technology for social impact, particularly in public health and community empowerment across the Asia-Pacific region.',
  researchFocus: 'Sustainable AI Infrastructure in Asia-Pacific',
  footerStatement: 'Building AI systems and digital infrastructure that support inclusive and sustainable technological development.'
};
