import { featuredProjects } from './projects';

interface SlideBase {
  id: string;
  eyebrow: string;
  durationMs: number;
}

export interface IntroductionSlide extends SlideBase {
  type: 'introduction';
  headline: string;
  name: string;
  role: string;
  experience: string;
  toolkit: readonly string[];
}

export interface ToolkitSlide extends SlideBase {
  type: 'toolkit';
  headline: string;
  technologies: readonly string[];
  workflow: readonly string[];
}

export interface ProjectSlide extends SlideBase {
  type: 'project';
  projectId: (typeof featuredProjects)[number]['id'];
  headline: string;
  context: string;
  workflow: readonly string[];
  secondaryWorkflow?: {
    label: string;
    steps: readonly string[];
  };
  note?: string;
  engineeringNote?: string;
}

export interface ContactSlide extends SlideBase {
  type: 'contact';
  headline: string;
  message: string;
}

export type RecruiterPresentationSlide =
  | IntroductionSlide
  | ToolkitSlide
  | ProjectSlide
  | ContactSlide;

export const recruiterPresentationSlides = [
  {
    id: 'introduction',
    type: 'introduction',
    eyebrow: '01 · BACKEND ENGINEERING',
    durationMs: 10_000,
    headline: 'I build backend APIs for business workflows.',
    name: 'Yogesh D.',
    role: 'Backend Developer',
    experience: 'Approximately 2 years',
    toolkit: ['Node.js', 'TypeScript', 'NestJS'],
  },
  {
    id: 'toolkit',
    type: 'toolkit',
    eyebrow: '02 · ENGINEERING TOOLKIT',
    durationMs: 10_000,
    headline: 'From API requests to stored data.',
    technologies: [
      'Node.js',
      'Express.js',
      'NestJS',
      'TypeScript',
      'MongoDB',
      'MySQL',
    ],
    workflow: ['API', 'Validation', 'Business Logic', 'Database'],
  },
  {
    id: 'healboxx',
    type: 'project',
    projectId: 'healboxx',
    eyebrow: '03 · HEALTHCARE & WELLNESS',
    durationMs: 10_000,
    headline: 'Appointments, wallet transactions, and rewards at HealBoxx.',
    context: 'HealBoxx · Appointment and wellness platform',
    workflow: ['Appointment', 'Acceptance / Timeout', 'Consultation', 'Completion'],
    secondaryWorkflow: {
      label: 'Wallet and earnings',
      steps: ['Held Funds', 'Appointment Completion', 'Professional Earnings'],
    },
    note: 'My scope: appointment modules, wallet functionality and transactions, coins, rewards, and related backend logic.',
  },
  {
    id: 'pk-enterprises',
    type: 'project',
    projectId: 'pk-enterprises',
    eyebrow: '04 · DAIRY MANAGEMENT SAAS',
    durationMs: 10_000,
    headline: 'My backend work on a multi-tenant dairy system.',
    context: 'PK Enterprises · Hierarchy-aware dairy operations',
    workflow: ['Dairy', 'Plant', 'Chilling Center', 'Route', 'Collection Center'],
    secondaryWorkflow: {
      label: 'Milk collection',
      steps: ['Farmer', 'Milk Collection', 'FAT / SNF', 'Rate Calculation', 'Reports'],
    },
  },
  {
    id: 'sri-azhagar-finance',
    type: 'project',
    projectId: 'sri-azhagar-finance',
    eyebrow: '05 · FINANCE & LOAN MANAGEMENT',
    durationMs: 10_000,
    headline: 'Loan schedules, agent collections, and daily finance work.',
    context: 'Sri Azhagar Finance Management System',
    workflow: ['Customer', 'Loan', 'Repayment Schedule', 'Collection', 'Installment Allocation'],
    secondaryWorkflow: {
      label: 'Daily operations',
      steps: ['Day Opening', 'Collection Activity', 'Income / Expenses', 'Day Closing'],
    },
    note: 'MongoDB transactions for financial operations.',
  },
  {
    id: 'contact',
    type: 'contact',
    eyebrow: '06 · LET’S CONNECT',
    durationMs: 10_000,
    headline: 'Let’s discuss backend engineering.',
    message: 'Open to Backend Developer opportunities in Chennai, India.',
  },
] satisfies readonly RecruiterPresentationSlide[];
