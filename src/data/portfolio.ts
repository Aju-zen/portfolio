export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface PersonalProject {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  visualKey: 'fittracker' | 'jobconnect' | 'phishguard' | 'showalert';
  screenshotPath?: string;
  githubUrl?: string;
  liveUrl?: string;
  statusNote: string;
  featured?: boolean;
}

export interface ClientProject {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  websiteUrl?: string;
  screenshotPath?: string;
  galleryImages?: readonly string[];
  galleryLabel?: string;
  previewHint?: string;
  visualKey: 'sneha' | 'gym';
  deploymentNote: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  items: string[];
  accentNote?: string;
}

export interface CertificationItem {
  id: string;
  index: string;
  title: string;
  issuer: string;
}

const assetUrl = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const PORTFOLIO_DATA = {
  profile: {
    brandName: 'AJAY R',
    fullName: 'Ajay R',
    location: 'Coimbatore, Tamil Nadu, India',
    shortLocation: 'Coimbatore, IN',
    email: 'ajuramesh2005@gmail.com',
    whatsappUrl: 'https://wa.me/_ajay_ramesh',
    linkedinUrl: 'https://linkedin.com/in/ajay-r-958236322',
    githubUrl: 'https://github.com/Aju-zen',
    identity: 'Full-Stack Developer | Freelancer | AI Systems Enthusiast | Creative Editor',
    footerIdentity: 'Full-Stack Developer | Freelancer | Creative Developer',
    availability: 'Available for freelance & roles',
    portraitPath: assetUrl('images/Portrait1.png'),
  },

  hero: {
    indexLabel: '00 / PORTFOLIO',
    headlineTop: 'BUILDING DIGITAL',
    headlineItalic: 'Experiences',
    headlineBottom: 'THAT MATTER.',
    leadStatement: 'Building digital experiences that make an impact.',
    intro:
      'I design and build websites, web applications and digital solutions. I enjoy combining full-stack development, AI technologies and creative thinking to turn ideas into practical products.',
    metadata: [
      { label: 'BASED IN', value: 'Coimbatore, India' },
      { label: 'DISCIPLINE', value: 'Full-Stack · AI · Creative' },
      {
        label: 'ACADEMICS',
        value: 'M.Tech CSE · 2023–2028 — Sri Krishna College of Engineering and Technology',
      },
    ],
  },

  navigation: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Work', href: '#work', id: 'work' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ] satisfies NavItem[],

  personalProjectsSection: {
    title: 'MINI WORKS & PROJECTS',
    number: '02',
    subtitle: 'Mini works, experiments and practical solutions done by me.',
  },

  personalProjects: [
    {
      id: 'fittracker',
      number: '01',
      shortTitle: 'ZenTrackr',
      title: 'ZenTrackr – Fitness Tracker & Nutrition Monitoring Platform',
      category: 'Full-Stack Web Application',
      description:
        'A full-stack fitness and nutrition monitoring application designed to help users track their daily nutrition, workouts, weight and long-term progress.',
      features: [
        'Nutrition tracking & calorie/macronutrient calculations',
        'Workout tracking & weight monitoring',
        '17-week progress tracking with weekly targets',
        'Reminders & progress dashboards',
        'Supabase cloud database & Cloudinary photo management',
      ],
      technologies: ['React', 'Supabase', 'Cloudinary'],
      visualKey: 'fittracker',
      screenshotPath: assetUrl('images/projects/Zen%20Trackr.png'),
      liveUrl: 'https://vercel.com/aju-zen/zen-trackr',
      statusNote: 'Source code private — walkthrough available on request',
      featured: true,
    },
    {
      id: 'jobconnect',
      number: '02',
      shortTitle: 'JobConnect',
      title: 'JobConnect – AI-Powered Job Portal',
      category: 'AI Recruitment Platform',
      description:
        'A job portal designed to simplify recruitment through AI-powered resume analysis, candidate matching and intelligent recommendations.',
      features: [
        'Job and applicant management',
        'AI resume analysis & skill-based scoring',
        'Candidate matching & shortlisting',
        'Generative AI course recommendations',
        'Dedicated recruiter & job-seeker dashboards',
      ],
      technologies: ['React', 'Node.js', 'MongoDB', 'Gemini AI'],
      visualKey: 'jobconnect',
      statusNote: 'Repository link private — architecture overview on request',
      featured: true,
    },
    {
      id: 'phishguard',
      number: '03',
      shortTitle: 'PhishGuard AI',
      title: 'PhishGuard AI (Extension) – AI-Powered Phishing Detection Platform',
      category: 'Cybersecurity & Browser Extension',
      description:
        'An AI-powered cybersecurity platform that analyzes URLs to identify potential phishing threats and provide risk assessments.',
      features: [
        'Real-time URL analysis & phishing classification',
        'Risk scoring & security alerts',
        'Backend APIs with React frontend interface',
      ],
      // ML-specific algorithm names omitted until confirmed directly against source code
      technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'Redis'],
      visualKey: 'phishguard',
      statusNote: 'Extension & API project — code details available on request',
    },
    {
      id: 'show-alert-bot',
      number: '04',
      shortTitle: 'Show Alert Bot',
      title: 'Show Alert Bot – Movie Notification Automation',
      category: 'Python Automation',
      description:
        'A Python-based automation project designed to monitor movie listings and notify users about relevant movie updates through Telegram.',
      features: [
        'Automated movie listing monitoring',
        'Browser automation workflow',
        'Telegram notification dispatch',
      ],
      technologies: ['Python', 'Playwright / Selenium', 'Telegram Bot API'],
      visualKey: 'showalert',
      statusNote: 'Automation workflow — integration status varies by target listing',
    },
  ] satisfies PersonalProject[],

  clientProjectsSection: {
    title: 'SELECTED CLIENT WORK',
    number: '01',
    subtitle: 'Digital solutions developed for real-world businesses.',
  },

  clientProjects: [
    {
      id: 'sneha-wire-netting',
      number: '01',
      title: 'Sneha Wire Netting',
      category: 'Business Website / Commercial Project',
      description:
        'A business website developed for an industrial wire netting company to establish its online presence and showcase its product catalogue.',
      features: [
        'Business landing page & SEO structure',
        'Product catalogue & individual product detail pages',
        'Product management dashboard',
        'YouTube video integration',
        'Supabase database integration',
        'Responsive design & Cloudflare deployment',
      ],
      websiteUrl: 'https://snehawirenetting.in',
      screenshotPath: assetUrl('images/projects/SnehaWireNettingIndustries.png'),
      galleryLabel: 'Admin Dashboard',
      previewHint: 'Click here to view admin dashboard',
      galleryImages: [
        assetUrl('images/projects/SnehaWireNetttingss(8).png'),
        assetUrl('images/projects/SnehaWireNetttingss(7).png'),
        assetUrl('images/projects/SnehaWireNetttingss(6).png'),
        assetUrl('images/projects/SnehaWireNetttingss(5).png'),
        assetUrl('images/projects/SnehaWireNetttingss(4).png'),
        assetUrl('images/projects/SnehaWireNetttingss(3).png'),
        assetUrl('images/projects/SnehaWireNetttingss(2).png'),
        assetUrl('images/projects/SnehaWireNetttingss(1).png'),
      ],
      visualKey: 'sneha',
      deploymentNote: 'Live commercial deployment',
    },
    {
      id: 'gym-attendance-tracker',
      number: '02',
      title: 'Zen Attendance Tracker',
      category: 'Gym Management / Commercial Project',
      description:
        'A web-based gym attendance management platform designed to help gym members monitor attendance, calculate attendance percentages and plan their sessions.',
      features: [
        'Attendance management & session planning',
        'Attendance percentage calculations',
        'Required-session calculations',
        'Workout progress tracking & dashboards',
      ],
      websiteUrl: 'https://zen-attedance-matrxden.vercel.app/checkin',
      screenshotPath: assetUrl('images/projects/Zen%20Attendance%20Tracker.png'),
      galleryLabel: 'Admin Dashboard',
      previewHint: 'Click here to view admin dashboard',
      galleryImages: [
        assetUrl('images/projects/ZenAttendance%20(5).png'),
        assetUrl('images/projects/ZenAttendance%20(4).png'),
        assetUrl('images/projects/ZenAttendance%20(3).png'),
        assetUrl('images/projects/ZenAttendance%20(2).png'),
        assetUrl('images/projects/ZenAttendance%20(1).png'),
      ],
      visualKey: 'gym',
      deploymentNote: 'Live commercial deployment',
    },
  ] satisfies ClientProject[],

  aboutSection: {
    title: 'A LITTLE ABOUT ME',
    number: '03',
    summary:
      'Computer Science student experienced in full-stack development, AI-driven systems, Generative AI and creative technologies. Skilled in React, Node.js, Python, AI prompt engineering and task automation, with a strong interest in simplifying repetitive tasks. Also experienced in photo and video editing, AI-generated images and videos, and multimedia content creation.',
    education: {
      institution: 'Sri Krishna College of Engineering and Technology',
      location: 'Coimbatore, India',
      degree: 'M.Tech – Computer Science and Engineering',
      duration: '2023–2028',
      currentYear: 'Fourth Year',
      cgpa: '8.0/10',
    },
    pillars: [
      {
        index: 'A',
        title: 'Engineering',
        text: 'Practical full-stack systems built with React, Node.js, Python, and relational or document databases.',
      },
      {
        index: 'B',
        title: 'Applied AI',
        text: 'Integrating LLM workflows, prompt engineering, and automation to remove repetitive friction.',
      },
      {
        index: 'C',
        title: 'Creative Media',
        text: 'Editorial pacing, motion graphics, and short-form storytelling across Adobe Premiere Pro, After Effects, and Photoshop.',
      },
    ],
  },

  skillsSection: {
    title: 'TOOLS OF MY TRADE',
    number: '04',
    subtitle: 'Capabilities across engineering, applied AI, digital marketing, and creative production.',
  },

  skillCategories: [
    {
      id: 'programming',
      index: '01',
      title: 'PROGRAMMING',
      items: ['Java', 'Python', 'JavaScript', 'C'],
    },
    {
      id: 'development',
      index: '02',
      title: 'DEVELOPMENT',
      items: ['React.js', 'Spring Boot', 'Node.js', 'Express.js', 'REST APIs', 'SQL', 'MongoDB'],
    },
    {
      id: 'ai-genai',
      index: '03',
      title: 'AI & GENERATIVE AI',
      items: [
        'Generative AI',
        'Prompt Engineering',
        'AI Image Generation',
        'AI Video Generation',
        'LLM Applications',
      ],
    },
    {
      id: 'creative',
      index: '04',
      title: 'CREATIVE',
      items: [
        'Adobe Premiere Pro',
        'Adobe After Effects',
        'Adobe Photoshop',
        'Reels / Short-Form Editing',
        'Motion Graphics',
      ],
    },
    {
      id: 'digital-marketing',
      index: '05',
      title: 'DIGITAL MARKETING',
      items: [
        'SEO',
        'Social Media Marketing',
        'Content Marketing',
        'Digital Campaigns',
        'Keyword Research',
      ],
    },
    {
      id: 'tools',
      index: '06',
      title: 'TOOLS',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Low-Code / No-Code Platforms'],
    },
    {
      id: 'professional',
      index: '07',
      title: 'PROFESSIONAL',
      items: [
        'Communication',
        'Creative Problem Solving',
        'Research & Analysis',
        'Collaborative Development',
      ],
    },
  ] satisfies SkillCategory[],

  certificationsSection: {
    title: 'LEARNING & CERTIFICATIONS',
    number: '05',
  },

  certifications: [
    {
      id: 'dbms',
      index: '01',
      title: 'DBMS I & II',
      issuer: 'Infosys Springboard',
    },
    {
      id: 'nosql',
      index: '02',
      title: 'NoSQL Databases',
      issuer: 'Infosys Springboard',
    },
    {
      id: 'java-basic',
      index: '03',
      title: 'Java (Basic)',
      issuer: 'HackerRank',
    },
    {
      id: 'se-agile',
      index: '04',
      title: 'Software Engineering & Agile Development',
      issuer: 'Infosys Springboard',
    },
    {
      id: 'react-basics',
      index: '05',
      title: 'React Basics',
      issuer: 'Meta / Coursera',
    },
    {
      id: 'dsa-java',
      index: '06',
      title: 'DSA using Java',
      issuer: 'Infosys Springboard',
    },
  ] satisfies CertificationItem[],

  contactSection: {
    indexLabel: '06 / CONTACT',
    heading: 'HAVE A PROJECT IN MIND?',
    supportingText:
      "Whether you're looking to build a website, develop a web application or explore a creative digital solution, let's connect.",
    freelanceNote:
      'Open to freelance client projects, full-stack engineering internships, and creative collaborations.',
  },
} as const;
