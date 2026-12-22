import { featuredProjects } from './projects';

const project = featuredProjects.find((entry) => entry.id === 'healboxx');

if (!project) {
  throw new Error('HealBoxx must exist in the featured project data.');
}

export const healboxxCaseStudy = {
  title: 'HealBoxx',
  category: 'Healthcare platform',
  role: 'Backend Developer · Appointment-related modules',
  overview:
    'HealBoxx is a healthcare platform with several backend modules. I worked on appointment booking and related workflows, wallet transactions, coins, and rewards.',
  technologies: project.technologies,
  responsibilities: [
    {
      id: 'appointment-booking',
      icon: 'appointment',
      title: 'Appointment booking',
      description:
        'I built backend workflows for booking appointments and handling their related business rules.',
    },
    {
      id: 'wallet-management',
      icon: 'wallet',
      title: 'Wallet management',
      description:
        'I worked on wallet functionality, wallet transactions, and the related backend logic.',
    },
    {
      id: 'coins-rewards',
      icon: 'coins',
      title: 'Coins and rewards',
      description:
        'I implemented backend functionality for coins and rewards.',
    },
    {
      id: 'appointment-timeouts',
      icon: 'workflow',
      title: 'Acceptance and timeouts',
      description:
        'I worked on the acceptance window and timeout handling for pending appointments.',
    },
  ],
  appointmentAreas: {
    title: 'Appointment-related work',
    description:
      'My appointment work covered booking, acceptance, and timeout handling.',
    items: [
      'Appointment booking workflows',
      'Acceptance-window and timeout handling',
      'Cancellation and no-show rules',
    ],
    note:
      'These areas don’t describe a production sequence, architecture, or API trace.',
  },
  walletAreas: {
    title: 'Wallet, coins, and rewards',
    description:
      'My work covered wallet transactions and the related appointment rules, along with coins and rewards.',
    items: [
      'Wallet functionality and transactions',
      'Held funds and transfer to professional earnings after appointment completion',
      'Coins and rewards',
    ],
    note:
      'Internal wallet refunds were supported; refunds to the original Razorpay payment method were not implemented. Exact balance rules and transaction guarantees aren’t specified.',
  },
  engineeringRecord: {
    documented: [
      'Appointment booking, acceptance-window, timeout, cancellation, and no-show workflows.',
      'Wallet holds and transfers to professional earnings after appointment completion.',
      'Coins and rewards functionality with related backend logic.',
      'MongoDB transactions for relevant financial operations.',
    ],
    notDocumented: [
      'Specific API endpoints or request and response contracts.',
      'Database schema, validation paths, and error-handling details.',
      'The exact timeout duration, specific wallet balance rules, or transaction guarantees.',
      'Specific technical challenges or implementation decisions.',
    ],
    note:
      'The project notes don’t include the API contracts or measured outcomes.',
  },
  ownership: {
    individual: [
      'Appointment booking workflows and related backend business logic.',
      'Wallet functionality and wallet transaction workflows.',
      'Coins, rewards, and related backend logic.',
    ],
    otherDeveloper: [
      'Course backend modules.',
      'E-commerce backend modules.',
    ],
    note: project.ownershipNote,
  },
  takeaways: [
    'My backend work covered appointment, wallet, coin, and reward workflows.',
    'Course and e-commerce backend modules were developed by another backend developer.',
  ],
} as const;

export type HealBoxxResponsibilityIcon =
  (typeof healboxxCaseStudy.responsibilities)[number]['icon'];
