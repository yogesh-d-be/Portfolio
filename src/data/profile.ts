export interface PersonalProfile {
  name: string;
  role: string;
  location: string;
  experienceSummary: string;
  availability: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface ProfessionalExperience {
  role: string;
  organization: string;
  location: string;
  technologies: readonly string[];
  responsibilities: readonly string[];
}

export interface TechnicalSkillGroup {
  category: string;
  primarySkills?: readonly string[];
  skills: readonly string[];
}

export const profile = {
  name: 'Yogesh D.',
  role: 'Backend Developer',
  location: 'Chennai, India',
  experienceSummary: 'Approximately 2 years',
  availability: 'Open to Backend Developer roles',
  email: 'yogesh.d.be@gmail.com',
  githubUrl: 'https://github.com/yogesh-d-be',
  linkedinUrl: 'https://www.linkedin.com/in/yogesh-d-mernstack/',
} satisfies PersonalProfile;

export const whatsappContactMessage =
  'Hi Yogesh, I came across your portfolio and would like to discuss a Backend Developer opportunity.';

export const whatsappContactUrl =
  `https://wa.me/917305799500?text=${encodeURIComponent(whatsappContactMessage)}`;

export const professionalExperience = [
  {
    role: 'Backend Developer',
    organization: 'WHY Global Services (WGS)',
    location: 'Chennai, India',
    technologies: [
      'Node.js',
      'Express.js',
      'NestJS',
      'TypeScript',
      'MongoDB',
      'MySQL',
      'JWT',
      'REST APIs',
    ],
    responsibilities: [
      'Build REST APIs and the backend logic behind application workflows.',
      'Design database models and maintain the relationships between records.',
      'Add JWT authentication and role-based access to backend features.',
      'Connect application workflows to third-party services.',
      'Build reports and data exports, and maintain existing applications.',
    ],
  },
] satisfies readonly ProfessionalExperience[];

export const technicalSkills = [
  {
    category: 'Backend',
    primarySkills: ['Node.js', 'Express.js', 'NestJS'],
    skills: ['Node.js', 'Express.js', 'NestJS', 'REST APIs'],
  },
  {
    category: 'Languages',
    skills: ['JavaScript', 'TypeScript'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    category: 'Tools & Web',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'JWT Auth',
      'React.js',
      'Next.js',
      'Mongoose',
      'TypeORM',
      'Redis',
      'BullMQ',
      'WebSocket',
      'Firebase',
      'Razorpay',
      'Twilio WhatsApp API',
      'Agora',
      'PDFKit',
      'ExcelJS',
      'Multer',
    ],
  },
] satisfies readonly TechnicalSkillGroup[];
