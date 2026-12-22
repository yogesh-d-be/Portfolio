export interface FeaturedProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  technologies: readonly string[];
  presentationTechnologies?: readonly string[];
  individualContributions: readonly string[];
  scopeHighlights: readonly string[];
  caseStudyPath: string;
  ownershipNote?: string;
  roleLabel?: string;
}

export interface EngineeringPrinciple {
  title: string;
  detail: string;
}

export const featuredProjects = [
  {
    id: 'healboxx',
    title: 'HealBoxx',
    category: 'Healthcare and wellness platform',
    summary:
      'Healthcare appointments, wallet activity, coins, and rewards across a wider wellness platform.',
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'BullMQ'],
    presentationTechnologies: ['BullMQ', 'WebSocket', 'Agora', 'Firebase'],
    scopeHighlights: [
      'Appointment lifecycle',
      'Wallet and earnings workflows',
      'Coins and rewards',
    ],
    caseStudyPath: '/projects/healboxx',
    individualContributions: [
      'Appointment booking, acceptance, and timeout workflows.',
      'Wallet holds and professional earnings transfers.',
      'Coins, rewards, and related backend business logic.',
    ],
    ownershipNote:
      'Course and e-commerce backend modules were developed by another backend developer.',
  },
  {
    id: 'pk-enterprises',
    title: 'PK Enterprises — Dairy Management SaaS',
    category: 'Multi-tenant dairy operations',
    summary:
      'Dairy hierarchy, farmer records, milk collection, equipment integrations, and reporting.',
    technologies: ['NestJS', 'TypeScript', 'MySQL', 'TypeORM', 'JWT'],
    presentationTechnologies: ['JWT', 'MySQL', 'Bluetooth analyser', 'DPU · HTTP', 'Offline sync'],
    caseStudyPath: '/projects/pk-enterprises',
    scopeHighlights: [
      'Hierarchy-aware access',
      'Milk collection and rate charts',
      'Equipment and offline sync',
    ],
    individualContributions: [
      'Backend APIs, dairy hierarchy, and role-based access.',
      'Farmer registration, milk collection, and FAT/SNF rate-chart workflows.',
      'Bluetooth analyser and DPU integration workflows, offline collection, and reporting.',
    ],
    ownershipNote:
      'Farmer payments are handled manually outside the application.',
  },
  {
    id: 'sri-azhagar-finance',
    title: 'Sri Azhagar Finance Management System',
    category: 'Finance and loan management',
    summary:
      'Loans, repayment schedules, field collections, and day-to-day financial records.',
    technologies: ['Node.js', 'NestJS', 'MongoDB', 'PDFKit'],
    presentationTechnologies: ['MongoDB transactions', 'WebSocket', 'Firebase', 'PDFKit'],
    caseStudyPath: '/projects/sri-azhagar-finance',
    scopeHighlights: [
      'Loan and repayment workflows',
      'Agent collection and reconciliation',
      'Financial operations and reports',
    ],
    individualContributions: [
      'Sole Backend Developer.',
      'Loan management, repayment schedules, and installment allocation.',
      'Agent collections, reconciliation, income and expenses, and PDF reports.',
    ],
    roleLabel: 'Sole Backend Developer',
  },
] satisfies readonly FeaturedProject[];

export const engineeringPrinciples = [
  {
    title: 'Clear API Contracts',
    detail:
      'Keep request and response shapes consistent, use clear HTTP status codes, and validate input at the API boundary.',
  },
  {
    title: 'Data Consistency',
    detail:
      'Check the current balance and workflow state before writing related booking or wallet records.',
  },
  {
    title: 'Authentication & Authorization',
    detail:
      'Use JWT authentication, then check the user’s role and access to the requested resource.',
  },
  {
    title: 'Validation & Error Handling',
    detail:
      'Return useful client errors from the API boundary without sending internal traces to the client.',
  },
  {
    title: 'Maintainable Code',
    detail:
      'Keep controllers, service logic, and TypeScript interfaces separate so changes are easier to follow.',
  },
  {
    title: 'Production Considerations',
    detail:
      'For third-party calls, pay attention to logs, environment configuration, and timeouts.',
  },
] satisfies readonly EngineeringPrinciple[];
