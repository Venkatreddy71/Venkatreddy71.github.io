export interface SkillItem {
  name: string;
  projectRef?: {
    slug: string;
    label: string;
  };
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: 'code' | 'layout' | 'server' | 'database' | 'cpu' | 'terminal' | 'book';
  description: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    iconName: 'code',
    description: 'Core languages applied across backend services, data pipelines, and algorithmic coding.',
    skills: [
      { name: 'Java' },
      { name: 'JavaScript (ES2022+)', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Python', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
      { name: 'SQL', projectRef: { slug: 'retail-data-pipeline', label: 'Star Schema SQL' } },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    iconName: 'layout',
    description: 'Component-driven UI engineering, client routing, responsive layouts, and interactive charts.',
    skills: [
      { name: 'React.js (18 / 19)', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'HTML5', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'CSS3 & Tailwind CSS', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Vite', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'React Router', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Responsive UI Design', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Data Visualization (Recharts / Plotly)', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    iconName: 'server',
    description: 'REST API design, authentication flows, authorization guards, and server-side document engines.',
    skills: [
      { name: 'Node.js', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Express.js', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'REST API Development', projectRef: { slug: 'paybridge', label: 'PayBridge' } },
      { name: 'Authentication & Bcrypt', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'JWT (JSON Web Tokens)', projectRef: { slug: 'ecosphere', label: 'EcoSphere' } },
      { name: 'Role-Based Access Control (RBAC)', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'PDFKit & Nodemailer', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    iconName: 'database',
    description: 'Document modeling, ORM-backed relational schemas, and analytical star schemas.',
    skills: [
      { name: 'MongoDB', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'Mongoose ODM', projectRef: { slug: 'peoplepay360', label: 'PeoplePay360' } },
      { name: 'PostgreSQL', projectRef: { slug: 'ecosphere', label: 'EcoSphere' } },
      { name: 'Prisma ORM', projectRef: { slug: 'ecosphere', label: 'EcoSphere' } },
      { name: 'MySQL', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
      { name: 'Relational Database Design', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
    ],
  },
  {
    id: 'ai-data',
    title: 'AI & Data Engineering',
    iconName: 'cpu',
    description: 'Tool-calling LLM orchestration, contextual prompting, data cleaning, and dimensional analytics.',
    skills: [
      { name: 'Anthropic Claude SDK', projectRef: { slug: 'paybridge', label: 'PayBridge' } },
      { name: 'Groq SDK (Llama 3.3)', projectRef: { slug: 'ecosphere', label: 'EcoSphere' } },
      { name: 'LLM Integration & Prompt Design', projectRef: { slug: 'paybridge', label: 'PayBridge' } },
      { name: 'Tool Calling Loops', projectRef: { slug: 'paybridge', label: 'PayBridge' } },
      { name: 'Pandas & NumPy', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
      { name: 'ETL Pipelines & Dimensional Modeling', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
      { name: 'Streamlit & Plotly', projectRef: { slug: 'retail-data-pipeline', label: 'Retail ETL' } },
    ],
  },
  {
    id: 'systems-tools',
    title: 'Systems & Developer Tools',
    iconName: 'terminal',
    description: 'Version control, containerization, network analysis, API testing, and deployment workflows.',
    skills: [
      { name: 'Git & GitHub' },
      { name: 'Docker & Docker Compose', projectRef: { slug: 'ecosphere', label: 'EcoSphere' } },
      { name: 'Computer Networks' },
      { name: 'Wireshark' },
      { name: 'Postman, Vercel & Render' },
      { name: 'JUnit, JMeter & Selenium' },
    ],
  },
  {
    id: 'cs-fundamentals',
    title: 'Computer Science Fundamentals',
    iconName: 'book',
    description: 'Core engineering theory reinforced through B.Tech CSE (Networks) coursework and system builds.',
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Database Management Systems (DBMS)' },
      { name: 'Operating Systems' },
      { name: 'Computer Networks' },
    ],
  },
];

export const LEARNING_INTERESTS = [
  'Network Security & Applied Cryptography',
  'Distributed Systems & Caching',
  'Multi-Step Agent Evaluation',
  'TypeScript Full-Stack Architectures',
];
