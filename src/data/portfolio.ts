import type {
  CertificationItem,
  CodingProfileItem,
  EducationItem,
  ExperienceItem,
  FeaturedProject,
  SkillGroup,
} from '../types/portfolio';

export const RESUME_ASSET_PATH = '/Nithish_Kumar_FSD.pdf';

export const personalInfo = {
  name: 'Nithish Kumar T',
  displayName: 'NITHISH KUMAR T',
  title: 'Full Stack Developer · MERN Stack & REST APIs',
  heroRole: 'SOFTWARE ENGINEER (FRESHER · 2027)',
  positioning:
    'Final-year B.Tech IT student (May 2027) and former Artifia Tech MERN Stack Intern with three deployed full-stack applications featuring JWT/RBAC security, MongoDB schemas, and automated backend tests.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'nithishkumar6442@gmail.com',
  phone: '+91 8072827804',
  phoneHref: 'tel:+918072827804',
  githubUrl: 'https://github.com/mernwithme',
  linkedinUrl: 'https://www.linkedin.com/in/nithish-kumar-518099301/',
  leetcodeUrl: 'https://leetcode.com/u/mernX/',
};

export const aboutContent = {
  lead: 'Seeking entry-level Software Engineer and Full Stack Developer opportunities to build reliable, well-tested web applications.',
  paragraphs: [
    'I build end-to-end web systems using React.js, TypeScript, Node.js, Express.js, and MongoDB—covering responsive client interfaces, RESTful API design, role-based access control, and database schema modeling.',
    'Rather than stopping at happy-path demos, my deployed projects incorporate automated backend test suites (node --test), server-side validation, rate limiting, and production deployment configurations across Vercel and Render.',
    'During my MERN Stack internship at Artifia Tech (Jan–Feb 2026), I focused on frontend feature development with React.js, REST API integration, UI debugging, and collaborative Git workflows.',
  ],
  pillars: [
    {
      label: 'Full-Stack Architecture',
      detail: 'React.js, TypeScript, Tailwind CSS, and Node.js/Express REST services with modular controller-service-model separation.',
    },
    {
      label: 'Auth, Security & Data',
      detail: 'JWT authentication, RBAC middleware, SHA-256 OTP verification, MongoDB aggregation pipelines, and Mongoose schema design.',
    },
    {
      label: 'Testing & Production Ops',
      detail: 'Automated node --test API/RBAC/security suites, Postman validation, reverse-proxy CORS/rate-limit hardening, and Vercel/Render deployments.',
    },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    summary: 'Core languages used across full-stack applications and algorithmic problem solving.',
    items: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'C', 'Python (Basic)'],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    summary: 'Component-driven UI engineering, hooks, routing, and responsive design.',
    items: ['React.js', 'React Hooks', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap 5'],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    summary: 'RESTful API services, authentication middleware, and real-time event handling.',
    items: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'Socket.io'],
  },
  {
    id: 'databases',
    category: 'Databases',
    summary: 'Document schema modeling, aggregation pipelines, and relational SQL fundamentals.',
    items: ['MongoDB (Mongoose, Aggregations)', 'MySQL', 'Database Schema Design'],
  },
  {
    id: 'testing',
    category: 'Testing & Quality',
    summary: 'Automated API/security verification and structured endpoint validation.',
    items: ['Node Test Runner (node --test)', 'Unit & Integration Testing', 'API Testing', 'Postman'],
  },
  {
    id: 'tools',
    category: 'Tools, Cloud & CS Core',
    summary: 'Version control, cloud deployment fundamentals, and computer science foundations.',
    items: [
      'Git & GitHub',
      'AWS (EC2, S3)',
      'Vercel',
      'Render',
      'Data Structures & Algorithms',
      'OOP',
      'DBMS',
      'Operating Systems',
    ],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'localmate',
    index: '01',
    name: 'LocalMate',
    category: 'Multi-Role Local Service Marketplace · MERN + Socket.io',
    problem:
      'Residents struggle to find verified local technicians (electricians, plumbers, mechanics) with transparent area coverage, booking status tracking, and direct communication.',
    whyItMatters:
      'Centralizes service discovery, provider approval, booking lifecycles, and customer-provider messaging in one accountable workflow with strict role isolation.',
    workflow:
      'Guest/Customer browses 13 Coimbatore service sectors → submits booking request → Provider accepts/rejects/completes via protected dashboard → Socket.io delivers real-time messages/notifications → Customer submits rating and review; Admin verifies provider credentials.',
    stack: [
      'React 19',
      'Tailwind CSS',
      'Bootstrap 5',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Socket.io',
      'Recharts',
    ],
    features: [
      'Role-Based Access Control (Customer, Service Provider, Admin) with dedicated protected dashboards.',
      'Area-based search and filtering across Coimbatore sectors and service categories.',
      'Booking lifecycle state transitions (pending → accepted/rejected → completed) with provider earnings analytics.',
      'Real-time chat and notification delivery over Socket.io paired with verified star ratings and reviews.',
    ],
    contribution:
      'Designed the 8 Mongoose models, built Express REST routes with JWT/RBAC middleware, added automated RBAC and security test suites, integrated Socket.io + Recharts dashboards in React, and configured production deployment.',
    frontendArch:
      'React 19 + Vite SPA with React Router v7 protected routes, AuthContext / ThemeContext / SocketContext providers, Axios interceptors, and Recharts provider revenue views.',
    backendArch:
      'Modular Express ES-module server with controller/route/middleware separation, Helmet headers, gzip compression, Morgan logging, and Socket.io attached to the HTTP server.',
    apiEndpoints: [
      'POST /api/auth/register | /api/auth/login',
      'GET/POST /api/services (sector & area filters)',
      'POST /api/bookings | PUT /api/bookings/:id/status',
      'POST /api/reviews | POST /api/messages',
      'GET /api/admin/stats | PUT /api/admin/users/:id/approve',
    ],
    databaseModels: ['User', 'Service', 'Category', 'Booking', 'Review', 'Message', 'Notification', 'Payment'],
    authAndSecurity:
      'JWT Bearer auth with bcryptjs hashing, role authorization middleware, Helmet, express-rate-limit (300 API / 30 auth req per 15m), and strict password field stripping.',
    challengesSolved: [
      'Reverse-proxy rate limiting broke behind Vercel/Render until enabling app.set("trust proxy", 1) and configuring forwarded-header validation.',
      'Unified /api and legacy non-prefixed route aliases plus CORS origin rules so Socket.io and REST requests worked cleanly across Vercel preview and custom domains.',
    ],
    testing:
      'Automated backend integration tests using Node Test Runner (node --test) across auth.test.js, booking.test.js, rbac.test.js (403 role isolation), and security.test.js (NoSQL { $gt: "" } login rejection & cross-user booking isolation).',
    previewVariant: 'localmate',
    githubUrl: 'https://github.com/mernwithme/LocalMate',
    liveUrl: 'https://local-mate-two.vercel.app/',
  },
  {
    id: 'expenseiq',
    index: '02',
    name: 'ExpenseIQ',
    category: 'Smart Expense & Budget Analytics Platform · MERN',
    problem:
      'Personal expense logs often lack structured monthly budget guardrails, automated aggregation analytics, and portable financial exports.',
    whyItMatters:
      'Enables users to log daily transactions, monitor category budget thresholds in real time, and export clean CSV/PDF/Excel summaries backed by database aggregations.',
    workflow:
      'User registers/authenticates via JWT + OTP → logs expenses and sets monthly category budgets → MongoDB aggregation pipelines compute category totals and 6-month trends → React + Chart.js renders live dashboards and PDF/CSV exports.',
    stack: [
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT',
      'Chart.js',
      'PDFKit',
    ],
    features: [
      'JWT authentication with refresh token flow, OTP verification, and protected React Router pages.',
      'Full expense CRUD with category filtering, date queries, and monthly budget vs. actual tracking.',
      'MongoDB aggregation pipelines powering Chart.js category breakdowns and 6-month spending trends.',
      'Server- and client-side report exports in CSV, PDF, and XLSX formats, plus OCR receipt scanning and AI insights modules.',
    ],
    contribution:
      'Architected the Express backend (28+ files across controllers, routes, models, and aggregation utilities), built Mongoose schemas and JWT/OTP auth flows, implemented React dashboard views with Axios token interceptors, and deployed to Vercel.',
    frontendArch:
      'React + Vite SPA using AuthContext, ProtectedRoute wrappers, Axios interceptors for token attachment, Tailwind CSS, and Chart.js / React-Chartjs-2 visualizations.',
    backendArch:
      'ES-module Express REST API structured into controllers, Mongoose models, validation middleware, MongoDB aggregation utilities, and scheduled monthly report jobs.',
    apiEndpoints: [
      'POST /api/auth/* (register, login, refresh, OTP)',
      'GET/POST/PUT/DELETE /api/expenses',
      'GET/POST /api/budgets | GET /api/analytics/*',
      'GET /api/export/* | GET /api/reports/*',
    ],
    databaseModels: ['User', 'Expense', 'Budget', 'Otp', 'Report', 'ReportHistory', 'AIInsight'],
    authAndSecurity:
      'JWT access + refresh tokens, bcryptjs password hashing, express-validator input rules, Helmet security headers, and strict per-user ownership checks on queries.',
    challengesSolved: [
      'Resolved cloud MongoDB/SMTP IPv6 connection timeouts on hosted Node runtimes by enforcing dns.setDefaultResultOrder("ipv4first") at server startup.',
      'Moved monthly and category trend calculations into MongoDB aggregation pipelines ($match, $group, $sort, $project) instead of fetching raw collections to the client.',
    ],
    testing:
      'Validated 30+ REST API endpoints with Postman and Mongoose validation middleware covering duplicate key errors, CastError handling, and invalid payload rejection.',
    previewVariant: 'expenseiq',
    githubUrl: 'https://github.com/mernwithme/expense-tracker',
    liveUrl: 'https://expense-tracker-red-seven-55.vercel.app/',
  },
  {
    id: 'eventify',
    index: '03',
    name: 'Eventify',
    category: 'Event Management & Opportunity Discovery · MERN',
    problem:
      'Event organizers and attendees juggle disconnected tools for private RSVP gatherings, ticketed public events, and discovering events matching user interests and budgets.',
    whyItMatters:
      'Combines event lifecycle management, secure OTP login, tamper-resistant ticket checkout verification, and transparent preference-based event ranking in one platform.',
    workflow:
      'User signs in with password + 6-digit email OTP → creates private events (with RSVP attendance toggle) or public concert events → Opportunity Intelligence scores public events against user interests, skills, location, and budget with match explanations.',
    stack: [
      'React 19',
      'Vite',
      'Bootstrap 5',
      'Node.js',
      'Express 5',
      'MongoDB',
      'JWT',
      'Nodemailer',
    ],
    features: [
      'Separate workflows for private personal gatherings (with RSVP attendance toggle) and public ticketed events.',
      'Two-step login with cryptographically random 6-digit email OTPs (SHA-256 hashed with 10-minute expiry).',
      'Opportunity Intelligence engine scoring events across category, tags, skills, budget, and online/in-person preference.',
      'Ticket booking flow with server-side price verification and Nodemailer confirmation receipts.',
    ],
    contribution:
      'Built the React frontend and Express 5 + Mongoose backend, implemented JWT + SHA-256 OTP authentication, designed the Opportunity Intelligence scoring service and explanation API, and wrote automated unit/security tests.',
    frontendArch:
      'React 19 + Vite SPA with React Router v7, Bootstrap 5 / React-Bootstrap components, AuthContext, and interactive preference and score-explanation modals.',
    backendArch:
      'Express 5 REST API separating route handlers, recommendation scoring service (scoreEventForUser, rankOpportunities), and Nodemailer SMTP service.',
    apiEndpoints: [
      'POST /api/auth/register | /login | /verify-login-otp',
      'GET/POST/PUT/DELETE /api/personal-events & /:id/rsvp',
      'GET/POST/PUT /api/concert-events | POST /api/payments',
      'GET /api/opportunities/recommended & /:eventId/explanation',
    ],
    databaseModels: ['User', 'PersonalEvent', 'ConcertEvent', 'Payment'],
    authAndSecurity:
      'JWT Bearer middleware, SHA-256 hashed 6-digit login OTPs with 10-minute TTL, owner-only update/delete guards, and server-side ticket amount verification.',
    challengesSolved: [
      'Prevented client-side ticket price tampering by validating submitted payment amounts against ConcertEvent.pricing[ticketCategory] on the server before persisting payments.',
      'Strictly excluded private PersonalEvent documents from Opportunity Intelligence recommendations while handling legacy event documents missing metadata gracefully.',
    ],
    testing:
      'Automated unit and security tests via Node Test Runner (node --test) in api.test.js (401 auth middleware & OTP hash/expiry assertions) and recommendation.test.js (scoring, budget, and legacy compatibility).',
    previewVariant: 'eventify',
    githubUrl: 'https://github.com/mernwithme/Eventify--event-management-system-',
    liveUrl: 'https://eventify-event-management-system-nine.vercel.app/',
  },
];

export const experiences: ExperienceItem[] = [
  {
    id: 'artifia-tech',
    role: 'MERN Stack Intern',
    company: 'Artifia Tech',
    location: 'India',
    period: 'January 2026 – February 2026',
    responsibilities: [
      'Built responsive frontend UI components and interactive views using React.js, JavaScript (ES6+), HTML5, and CSS3.',
      'Integrated backend REST API endpoints with React components to manage data fetching, form states, and user workflows.',
      'Debugged frontend rendering, component state, and client-server API integration issues to improve application reliability.',
      'Managed feature updates and team collaboration using Git and GitHub version control workflows.',
    ],
    stack: ['React.js', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'REST API Integration', 'Git & GitHub'],
  },
];

export const education: EducationItem[] = [
  {
    degree: 'B.Tech – Information Technology',
    institution: 'Sri Shakthi Institute of Engineering and Technology',
    period: 'September 2023 – May 2027',
    cgpa: '7.54 / 10',
    location: 'Coimbatore, India',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Skill Builder',
    year: '2026',
    focus: 'Cloud deployment concepts, EC2/S3 fundamentals, IAM, and shared responsibility.',
  },
];

export const codingProfile: CodingProfileItem = {
  title: 'LeetCode Coding Profile (@mernX)',
  platform: 'Data Structures & Algorithms in Java',
  description:
    'Regular algorithmic problem-solving practice in Java focused on interview fundamentals and time/space complexity analysis.',
  topics: ['Arrays & Strings', 'Hashing', 'Linked Lists & Stacks', 'Trees & Graphs', 'Dynamic Programming'],
  url: 'https://leetcode.com/u/mernX/',
};
