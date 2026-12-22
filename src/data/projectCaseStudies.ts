export interface ProjectCaseStudyWorkflow {
  title: string;
  steps: readonly string[];
  note?: string;
}

export interface ProjectCaseStudyData {
  id: 'pk-enterprises' | 'sri-azhagar-finance';
  title: string;
  pageTitle: string;
  metaDescription: string;
  category: string;
  role: string;
  summary: string;
  scopeSummary: string;
  businessProblem: string;
  projectContext: string;
  technologies: readonly string[];
  architectureNote: string;
  architectureLayers: readonly {
    label: string;
    title: string;
    items: readonly string[];
  }[];
  moduleGroups: readonly {
    title: string;
    description: string;
    items: readonly string[];
  }[];
  workflows: readonly ProjectCaseStudyWorkflow[];
  loanExample?: {
    loanAmount: string;
    interestDeduction: string;
    feeDeduction: string;
    amountDisbursed: string;
    repaymentObligation: string;
  };
  engineeringChallenges: readonly {
    title: string;
    verified: string;
    implementation: string;
    boundary?: string;
  }[];
  takeaways: readonly string[];
  previousProject: { title: string; path: string };
  nextProject: { title: string; path: string };
}

export const pkEnterprisesCaseStudy = {
  id: 'pk-enterprises',
  title: 'PK Enterprises — Dairy Management SaaS',
  pageTitle: 'PK Enterprises Dairy Management Case Study | Yogesh D.',
  metaDescription:
    'Backend case study of PK Enterprises, covering dairy hierarchy, milk collection, reporting, hardware integrations, subscriptions, and manual farmer payments.',
  category: 'Multi-tenant dairy operations',
  role: 'Backend Developer',
  summary:
    'I worked on backend features for a dairy platform that manages its operating hierarchy, milk collection, reporting, and administration.',
  scopeSummary:
    'I built backend APIs and business logic for dairy hierarchy and access, milk collection, device integrations, reports, and platform services.',
  businessProblem:
    'The platform supports multiple dairy organizations and operating units. Collection records, reports, and admin tools need to respect each user’s place in that hierarchy and their assigned role.',
  projectContext:
    'The hierarchy runs from Dairy to Plant, Chilling Center, Route, and Collection Center. The platform also manages farmer and user records, devices, inventory, notices, and platform services. Farmer payments are handled manually outside the application.',
  technologies: [
    'NestJS',
    'TypeScript',
    'MySQL',
    'TypeORM',
    'JWT',
    'ExcelJS',
    'Multer',
    'Firebase',
    'Razorpay',
    'DPU · HTTP',
    'Bluetooth analyser',
    'Expo push notifications',
  ],
  architectureNote:
    'This groups the backend areas covered here. Deployment details and the tenant-isolation mechanism are not specified.',
  architectureLayers: [
    {
      label: 'OPERATING HIERARCHY',
      title: 'Dairy operations',
      items: ['Dairy', 'Plant', 'Chilling Center', 'Route', 'Collection Center'],
    },
    {
      label: 'BACKEND',
      title: 'NestJS modules',
      items: ['Hierarchy and access', 'Collection and rate charts', 'Reports and platform services'],
    },
    {
      label: 'DATA AND INTEGRATIONS',
      title: 'Storage and devices',
      items: ['TypeORM · MySQL', 'DPU over HTTP', 'Bluetooth milk analyser'],
    },
  ],
  moduleGroups: [
    {
      title: 'Hierarchy and access',
      description: 'I worked on organization records and access across the dairy hierarchy.',
      items: [
        'Multi-tenant hierarchy management and role-based authorization',
        'Farmer and user management',
        'Collection-center management',
        'Inventory and device management',
        'Banners and notices',
      ],
    },
    {
      title: 'Collection and equipment',
      description: 'Milk collection records and the equipment integrations used in that work.',
      items: [
        'Milk collection and DPU synchronization',
        'Bluetooth milk-analyser integration',
        'FAT/SNF collection calculations and rate-chart management',
        'Offline collection and synchronization',
      ],
    },
    {
      title: 'Reporting and platform services',
      description: 'Reporting and the platform features that support day-to-day operations.',
      items: [
        'Dashboard and reporting APIs with Excel exports',
        'Expo push-notification functionality',
        'SMS wallet and credit workflows',
        'Subscription management',
      ],
    },
  ],
  workflows: [
    {
      title: 'Dairy hierarchy and access',
      steps: ['Dairy', 'Plant', 'Chilling Center', 'Route', 'Collection Center'],
      note:
        'Access follows the operating hierarchy and assigned roles. Hierarchy registration uses database transactions; the project details don’t specify how tenant isolation is implemented.',
    },
    {
      title: 'Milk collection and reporting',
      steps: [
        'Collection entry',
        'FAT / SNF values',
        'Applicable rate chart',
        'Collection record',
        'Statements and reports',
      ],
      note:
        'Cow, Buffalo, and Common rate charts use effective dates. The formula, thresholds, and rate values aren’t specified here.',
    },
    {
      title: 'Equipment and synchronization',
      steps: [
        'Bluetooth analyser or DPU',
        'Configured communication',
        'Collection operations',
        'DPU synchronization',
      ],
      note:
        'The DPU communicates over HTTP. Device models, message formats, and offline conflict-resolution rules aren’t specified.',
    },
  ],
  engineeringChallenges: [
    {
      title: 'Keeping access aligned with the dairy hierarchy',
      verified:
        'The system supports multiple dairy organizations, role-based access, and hierarchy registration.',
      implementation:
        'I worked on access across the organization levels and assigned roles. Hierarchy registration uses a database transaction.',
      boundary:
        'The project details don’t specify the tenant-isolation mechanism or a complete set of permission rules.',
    },
    {
      title: 'Processing collection and device data',
      verified:
        'The backend supports milk collection, DPU command processing and synchronization, Bluetooth analyser integration, and offline collection.',
      implementation:
        'DPU communication uses HTTP as part of the collection workflow.',
      boundary:
        'The device message formats and offline conflict-resolution behavior aren’t specified.',
    },
    {
      title: 'Applying rate charts consistently',
      verified:
        'Cow, Buffalo, and Common rate-chart strategies are available and charts use effective dates.',
      implementation:
        'Collection uses the configured chart strategy and effective date.',
      boundary:
        'The chart formulas, thresholds, and rate values aren’t specified.',
    },
    {
      title: 'Supporting reports and external services',
      verified:
        'I worked on dashboard and reporting APIs, Excel exports, Expo push functionality, SMS credits, and subscription management. Razorpay is listed in the project technology stack, but the payment flow isn’t specified.',
      implementation:
        'I worked on these backend modules and integrations.',
      boundary:
        'The project details don’t confirm automatic collection-notification triggers, push delivery receipts, payment-signature verification for every flow, or production broadcast delivery.',
    },
  ],
  takeaways: [
    'Backend access must account for both tenant context and the dairy operating hierarchy.',
    'Collection depends on rate-chart settings and equipment workflows whose exact protocols and formulas are not documented.',
    'Reporting and platform services support operations; farmer payments remain manual outside the application.',
  ],
  previousProject: { title: 'HealBoxx', path: '/projects/healboxx' },
  nextProject: {
    title: 'Sri Azhagar Finance Management System',
    path: '/projects/sri-azhagar-finance',
  },
} satisfies ProjectCaseStudyData;

export const sriAzhagarFinanceCaseStudy = {
  id: 'sri-azhagar-finance',
  title: 'Sri Azhagar Finance Management System',
  pageTitle: 'Sri Azhagar Finance Backend Case Study | Yogesh D.',
  metaDescription:
    'Backend case study of Sri Azhagar Finance Management System, covering loans, repayment schedules, installment allocation, agent collections, and daily operations.',
  category: 'Finance and loan management',
  role: 'Sole Backend Developer',
  summary:
    'I built the backend for loan administration, repayment schedules, agent collections, and daily financial operations.',
  scopeSummary:
    'I was the sole backend developer. I built the Node.js and NestJS APIs, data workflows, financial operations, and integrations for the Admin and Agent applications.',
  businessProblem:
    'Administrators and field agents use separate applications to manage customers and loans, collect repayments, view reports, and track daily balances. The backend connects those workflows to the same loan, collection, and payment-history records.',
  projectContext:
    'The Admin panel covers agents, routes, customers, loan approvals, collections, reports, and daily operations. The Agent panel covers customer and loan records, collections, route-wise dues, and daily summaries.',
  technologies: [
    'Node.js',
    'NestJS',
    'MongoDB',
    'Mongoose',
    'MongoDB transactions',
    'JWT',
    'WebSocket',
    'Firebase',
    'PDFKit',
  ],
  architectureNote:
    'The Admin and Agent apps are the clients for these backend workflows. My contribution was on the backend.',
  architectureLayers: [
    {
      label: 'CLIENT CONTEXT',
      title: 'Admin and Agent applications',
      items: ['Admin mobile application', 'Agent mobile application'],
    },
    {
      label: 'BACKEND',
      title: 'NestJS APIs and business logic',
      items: ['JWT and role-based access', 'Loans and repayment schedules', 'Collections and daily operations'],
    },
    {
      label: 'DATA AND INTEGRATIONS',
      title: 'Persistence and services',
      items: ['MongoDB · Mongoose · transactions', 'Firebase and WebSocket', 'PDFKit reports'],
    },
  ],
  moduleGroups: [
    {
      title: 'Admin panel',
      description: 'Admin APIs for loan oversight and the daily work of the finance office.',
      items: [
        'Agent creation and credential management',
        'Route creation and agent assignments',
        'Customer management, loan management, and agent loan approval',
        'Collection management, reports, summaries, and statements',
        'PDF generation in two languages',
        'Income and expense tracking; opening and closing balances; daily closing',
        'Login and location monitoring',
      ],
    },
    {
      title: 'Agent panel',
      description: 'Agent APIs for customer records and collections in the field.',
      items: [
        'Customer creation and management',
        'Loan records and daily collections',
        'Payment history and route-wise dues',
        'Daily reports and summaries',
        'Income and expense tracking',
        'Daily photo capture on first login',
      ],
    },
    {
      title: 'Shared backend services',
      description: 'APIs and integrations shared by the Admin and Agent workflows.',
      items: [
        'NestJS APIs, business logic, and MongoDB data models',
        'JWT authentication and role-based access control',
        'MongoDB transactions for financial operations',
        'Firebase notifications and WebSocket communication',
        'PDFKit reporting',
      ],
    },
  ],
  workflows: [
    {
      title: 'Loan setup and repayment',
      steps: [
        'Customer',
        'Loan approval',
        'Upfront deductions',
        'Amount disbursed',
        'Repayment schedule',
      ],
      note:
        'Repayment schedules support daily, weekly, and monthly frequencies. The backend also supports loan status updates and early closure.',
    },
    {
      title: 'Collection and installment allocation',
      steps: [
        'Agent collection',
        'Collection record',
        'Partial or advance allocation',
        'Payment history',
      ],
      note:
        'Payment history records the amount received and the number of installments covered as separate values. The allocation order isn’t specified.',
    },
    {
      title: 'Daily financial operations',
      steps: ['Day opening', 'Collections', 'Income and expenses', 'Day closing and reconciliation'],
      note:
        'The workflow includes opening balances, collections, income, expenses, and day closing. The reconciliation formula isn’t specified.',
    },
  ],
  loanExample: {
    loanAmount: '₹50,000',
    interestDeduction: '₹4,500',
    feeDeduction: '₹500',
    amountDisbursed: '₹45,000',
    repaymentObligation: '₹50,000',
  },
  engineeringChallenges: [
    {
      title: 'Separating disbursement from repayment obligation',
      verified:
        'The supplied example deducts interest and fees upfront while keeping the repayment obligation at the loan amount.',
      implementation:
        'I kept the amount disbursed and the amount due for repayment separate in the loan workflow.',
    },
    {
      title: 'Handling different repayment schedules',
      verified:
        'Daily, weekly, and monthly schedules are supported, along with partial and advance installment allocation.',
      implementation:
        'Collection records include the amount paid and the number of installments covered as separate details.',
      boundary:
        'The schedule rules and installment allocation order aren’t specified.',
    },
    {
      title: 'Maintaining transaction consistency',
      verified: 'MongoDB transactions are used for financial operations.',
      implementation:
        'Transactions are used for financial operations. The project details don’t say that every write or workflow uses one.',
    },
    {
      title: 'Supporting Admin and Agent workflows',
      verified:
        'The system has separate Admin and Agent applications with JWT authentication and role-based access control.',
      implementation:
        'I built backend APIs for both applications. The available details don’t spell out each role’s permissions.',
      boundary:
        'A full permission matrix and the individual policy rules aren’t specified.',
    },
    {
      title: 'Reconciling daily operations',
      verified:
        'Day opening, collections, income and expenses, day closing, and reconciliation workflows are documented.',
      implementation:
        'I supported the daily opening, collection, expense, income, and closing workflows.',
      boundary:
        'The reconciliation formula isn’t specified.',
    },
  ],
  takeaways: [
    'A loan’s disbursed amount and repayment obligation can differ when interest and fees are deducted upfront.',
    'Collection amount and installments covered are separate facts in payment history.',
    'Admin and Agent workflows use shared backend capabilities, with MongoDB transactions used for financial operations.',
  ],
  previousProject: { title: 'PK Enterprises', path: '/projects/pk-enterprises' },
  nextProject: { title: 'HealBoxx', path: '/projects/healboxx' },
} satisfies ProjectCaseStudyData;
