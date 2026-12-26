export interface ProjectItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  summary: string;
  stack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  badge: string;
  title: string;
  place: string;
  summary: string;
  details: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  current?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  detail: string;
}

export const PROFILE = {
  name: 'Ankit Gupta',
  role: 'Backend Developer (Fresher)',
  degreeShort: 'BCA 3rd-Year Student (2027) · 8.7 GPA',
  institution: 'Nopany Institute of Management Studies, Kolkata',
  shortBio:
    'I am a third-year BCA student (Class of 2027) passionate about building fast, dependable web backends and helpful AI applications using Node.js, Express.js, MongoDB, and SQL.',
  location: 'Howrah, West Bengal, India 711101',
  phone: '+91 8420487114',
  email: 'ankitgupta5579@gmail.com',
  linkedin: 'https://linkedin.com/in/ankit-gupta-b63b9432b',
  github: 'https://github.com/ankitgupta5579',
};

export const MARQUEE_SKILLS = [
  'Node.js',
  'Express.js',
  'MongoDB Atlas',
  'MySQL',
  'JavaScript',
  'Java (Core)',
  'Python',
  'React.js',
  'Tailwind CSS',
  'Razorpay Payments',
  'Git & GitHub',
  'Postman',
  'Vercel & Render',
  'Generative AI',
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'mern-training',
    year: 'Aug – Dec 2026',
    badge: 'Training',
    title: 'MERN Stack Development Training',
    place: 'Euphoria GenX',
    summary:
      'Hands-on training focused on building full-stack web apps and complete e-commerce backends with Node.js, Express, and MongoDB.',
    details: [
      'Completed MERN Stack Development Training at Euphoria GenX (Aug 2026 – Dec 2026).',
      'Built a six-module e-commerce backend covering products, categories, cart, wishlist, addresses, and orders.',
      'Implemented encrypted sign-in flows, admin permissions, and verified Razorpay checkout & webhooks.',
    ],
  },
  {
    id: 'ibm-skillsbuild',
    year: 'Aug – Sep 2026',
    badge: 'Internship',
    title: 'IBM SkillsBuild Data Analytics with AI',
    place: 'AICTE & BharatCares (6 Weeks)',
    summary:
      'Explored practical data analytics and AI workflows on real datasets over a 6-week virtual internship.',
    details: [
      'Completed the 6-week IBM SkillsBuild Data Analytics with AI Internship Program with AICTE and BharatCares.',
      'Applied structured problem-solving and data analysis alongside SQL and database concepts.',
    ],
  },
  {
    id: 'hack2skill',
    year: 'Sep 2026',
    badge: 'Challenge & Course',
    title: 'Hack2Skill Prompt Wars & AI Analytics',
    place: 'Hack2Skill · CodeWithHarry',
    summary:
      'Built and launched two live AI web apps—Planora and BreatheWell—and completed an AI-Powered Data Analytics course.',
    details: [
      'Built Planora (deployed on Render) and BreatheWell (deployed on Vercel) for Hack2Skill Prompt Wars.',
      'Completed the Ultimate Job-Ready AI-Powered Data Analytics Course by CodeWithHarry (Sep 2026).',
    ],
  },
  {
    id: 'bca-degree',
    year: 'Expected Jun 2027',
    badge: 'Education',
    title: 'Bachelor of Computer Applications (BCA)',
    place: 'Nopany Institute of Management Studies, Kolkata',
    summary:
      'Maintaining an 8.7 GPA while studying OOP, DBMS, Data Structures, and web application development.',
    details: [
      'Bachelor of Computer Applications (BCA) — Expected Jun 2027 | GPA: 8.7.',
      'Higher Secondary (12th) — Samaritan Mission School (High), Howrah, WB | 72%.',
      'Secondary (10th) — Prom High School, Howrah, WB | 64%.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ecommerce-backend',
    num: '01',
    tag: 'E-Commerce Backend',
    title: 'Online Home Appliances Store',
    subtitle: 'Node.js · Express.js · MongoDB Atlas · Razorpay',
    summary:
      'Powers a complete home-appliances shopping experience—handling user accounts, product catalogs, carts, wishlists, delivery addresses, tamper-proof checkout totals, and verified Razorpay payments.',
    stack: ['Node.js', 'Express.js', 'MongoDB Atlas', 'JWT', 'bcrypt', 'Razorpay', 'Postman'],
    highlights: [
      'Developed the backend using Node.js, Express.js and MongoDB Atlas with MVC architecture for a React.js e-commerce web application.',
      'Implemented bcrypt password hashing, JWT authentication, protected routes, and admin access controls.',
      'Designed MongoDB schemas for six modules: products, categories, cart, wishlist, delivery addresses, and orders.',
      'Calculated order totals on the server side to prevent price tampering from the client.',
      'Integrated Razorpay payments: order creation, payment signature verification, and duplicate-safe webhook verification.',
      'Tested endpoints with Postman and inspected data with MongoDB Compass.',
    ],
    githubUrl: 'https://github.com/ankitgupta5579/online-homeappliances',
  },
  {
    id: 'planora',
    num: '02',
    tag: 'Live AI Web App',
    title: 'Planora: Celebration & Event Planner',
    subtitle: 'Generative AI · Prompt Engineering · Render',
    summary:
      'Turns any occasion into an organized celebration blueprint—generating realistic budgets, step-by-step timelines, vendor checklists, and creative themes for weddings, birthdays, and corporate events.',
    stack: ['Generative AI', 'Prompt Engineering', 'AI-Assisted Dev', 'Render'],
    highlights: [
      'Built a web app that generates budgets, timelines, vendor checklists, and theme ideas for weddings, birthdays, and corporate events.',
      'Refined prompts, tested outputs, and deployed the live app on Render.',
      'Built as part of the Hack2Skill Prompt Wars Challenge.',
    ],
    githubUrl: 'https://github.com/ankitgupta5579/Planora',
    liveUrl: 'https://planora-njz8.onrender.com',
  },
  {
    id: 'breathewell',
    num: '03',
    tag: 'Live AI Assistant',
    title: 'BreatheWell: Smog & Air Assistant',
    subtitle: 'Generative AI · Vercel Deployment',
    summary:
      'Gives families clear, personalized advice during winter smog and high pollution days—combining thoughtful prompt design with a smooth web deployment on Vercel.',
    stack: ['Generative AI', 'Prompt Engineering', 'AI-Assisted Dev', 'Vercel'],
    highlights: [
      'Built a web assistant that gives families personalized advice on winter smog and air pollution using generative AI.',
      'Configured and deployed the application on Vercel.',
      'Built as part of the Hack2Skill Prompt Wars Challenge.',
    ],
    githubUrl: 'https://github.com/ankitgupta5579/breathewell',
    liveUrl: 'https://breathewell-assistant.vercel.app',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming Languages',
    items: ['JavaScript', 'Java (Core)', 'Python (Basic)', 'SQL'],
  },
  {
    category: 'Backend & Security',
    items: ['Node.js', 'Express.js', 'MVC Architecture', 'JWT Authentication', 'bcrypt', 'Webhooks'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'MongoDB Atlas', 'MySQL'],
  },
  {
    category: 'Frontend (Working Knowledge)',
    items: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    category: 'Core Concepts',
    items: ['OOP', 'DBMS', 'Data Structures & Algorithms (Basics)', 'API Integration'],
  },
  {
    category: 'Tools & Cloud',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'MongoDB Compass', 'Render', 'Vercel'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Nopany Institute of Management Studies, Kolkata',
    period: 'Expected Jun 2027',
    score: 'GPA: 8.7',
    current: true,
  },
  {
    degree: 'Higher Secondary (12th)',
    institution: 'Samaritan Mission School (High), Howrah, WB',
    period: 'Completed',
    score: '72%',
  },
  {
    degree: 'Secondary (10th)',
    institution: 'Prom High School, Howrah, WB',
    period: 'Completed',
    score: '64%',
  },
];

export const TRAINING = {
  title: 'MERN Stack Development Training',
  stack: 'React.js, Node.js, Express.js, MongoDB',
  provider: 'Euphoria GenX',
  period: 'Aug 2026 - Dec 2026',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'IBM SkillsBuild Data Analytics with AI Internship Program',
    issuer: 'AICTE and BharatCares',
    date: '6 weeks, Aug 2026 - Sep 2026',
    detail: 'Completed structured data analytics and AI internship training.',
  },
  {
    title: 'Ultimate Job-Ready AI-Powered Data Analytics Course',
    issuer: 'CodeWithHarry',
    date: 'Sep 2026',
    detail: 'Applied data analytics workflows and SQL problem solving.',
  },
  {
    title: 'Hack2Skill Prompt Wars Challenge (Participant)',
    issuer: 'Hack2Skill',
    date: 'Participant',
    detail: 'Built and deployed Planora and BreatheWell.',
  },
];
