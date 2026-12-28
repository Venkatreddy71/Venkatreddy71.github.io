export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  gradeLabel: string;
  gradeValue: string;
  highlights: string[];
  coursework?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  credentialId: string;
  date: string;
  verificationUrl: string;
  certificateImage: string;
  status: 'verified' | 'editable_placeholder';
  visible?: boolean;
  notes: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  date: string;
  summary: string;
  badge: string;
}

export interface ProfileConfig {
  name: string;
  firstName: string;
  lastName: string;
  username: string;
  location: string;
  availability: {
    status: string;
    details: string;
    graduationYear: number;
  };
  title: string;
  roleLinePrimary: string;
  roleLineSecondary: string;
  heroHeadline: string;
  heroIntro: string;
  aboutSummary: string[];
  careerObjective: string;
  careerInterests: string[];
  resume: {
    url: string;
    filename: string;
    lastVerified: string;
  };
  links: {
    email: string;
    github: string;
    linkedin: string | null;
    linkedinVerified: boolean;
    leetcode: string;
    website: string;
  };
  education: EducationItem[];
  achievements: AchievementItem[];
  certifications: CertificationItem[];
  problemSolving: {
    title: string;
    summary: string;
    tags: string[];
    repositoryUrl: string;
    leetcodeUrl: string;
  };
}

export const PROFILE: ProfileConfig = {
  name: 'Venkat Marthala',
  firstName: 'Venkat',
  lastName: 'Marthala',
  username: 'Venkatreddy71',
  location: 'Telangana, India',
  availability: {
    status: 'Open to Internships, PPO & 2027 Graduate Roles',
    details:
      'Available for Software Engineering, Full-Stack, Applied AI, and Data Engineering internships or full-time 2027 graduate opportunities.',
    graduationYear: 2027,
  },
  title: 'Aspiring Software Engineer | Full-Stack Development & Applied AI',
  roleLinePrimary: 'Aspiring Software Engineer',
  roleLineSecondary: 'Full-Stack Development & Applied AI',
  heroHeadline: 'Building intelligent, practical software systems.',
  heroIntro:
    'Computer Science & Engineering (Networks) undergraduate at KITS Warangal (Class of 2027). I build full-stack web applications, applied AI workflows, and cloud-ready data pipelines focused on clean architecture and reliable execution.',
  aboutSummary: [
    'I am a B.Tech undergraduate in Computer Science and Engineering (Networks) at Kakatiya Institute of Technology and Science, Warangal (2023–2027). My work spans full-stack web applications, AI-assisted backend workflows, and structured data pipelines.',
    'Alongside core coursework in computer networks, database management systems, operating systems, and algorithms, I enjoy designing relational and document schemas, building reliable REST APIs, and shipping practical software.',
  ],
  careerObjective:
    'Looking for software engineering, full-stack development, applied AI, or data engineering internships, PPO opportunities, and 2027 graduate roles.',
  careerInterests: [
    'Software Engineering',
    'Full-Stack Development',
    'Applied AI',
    'Agentic AI',
    'Data Engineering',
    'Cybersecurity',
    'Computer Networks',
  ],
  resume: {
    url: '/resume/Venkat_Marthala_Resume.pdf',
    filename: 'Venkat_Marthala_Resume.pdf',
    lastVerified: 'December 2026',
  },
  links: {
    email: 'venkatmarthala16@gmail.com',
    github: 'https://github.com/Venkatreddy71',
    linkedin: 'https://www.linkedin.com/in/venkat-marthala',
    linkedinVerified: true,
    leetcode: 'https://leetcode.com/u/4LIQemzocC/',
    website: 'https://venkatreddy71.github.io/',
  },
  education: [
    {
      id: 'btech',
      degree: 'B.Tech in Computer Science and Engineering',
      specialization: 'Specialization in Computer Networks',
      institution: 'Kakatiya Institute of Technology and Science (KITS), Warangal',
      location: 'Warangal, Telangana',
      period: '08/2023 – 05/2027',
      gradeLabel: 'CGPA',
      gradeValue: '8.15 / 10',
      highlights: [
        'Odoo Hackathon 2026 Finalist (top 400 of 8,000 teams) with PeoplePay360.',
        'Technical Event Organizer leading a 45-member workshop coordination team.',
      ],
      coursework: [
        'Data Structures & Algorithms',
        'Computer Networks',
        'Database Management Systems',
        'Operating Systems',
        'Object-Oriented Programming',
      ],
    },
    {
      id: 'intermediate',
      degree: 'Intermediate (MPC)',
      institution: 'Sri Chaitanya Junior Kalasala',
      location: 'Hyderabad, Telangana',
      period: '06/2021 – 03/2023',
      gradeLabel: 'CGPA',
      gradeValue: '9.38 / 10',
      highlights: [
        'Mathematics, Physics, and Chemistry (MPC) track building strong quantitative foundations.',
      ],
    },
    {
      id: 'ssc',
      degree: 'Class X (SSC)',
      institution: 'Kakatiya High School',
      location: 'Jammikunta, Telangana',
      period: '06/2020 – 03/2021',
      gradeLabel: 'CGPA',
      gradeValue: '10.0 / 10',
      highlights: ['Completed secondary schooling with a 10.0/10 GPA.'],
    },
  ],
  achievements: [
    {
      id: 'odoo-2026',
      title: 'Odoo Hackathon 2026 Finalist',
      organization: 'Odoo Hackathon · Team of 4',
      date: '09/2026',
      summary: 'Reached the final round as one of 400 finalist teams selected out of 8,000 participating teams.',
      badge: 'Top 400 / 8,000 Teams',
    },
    {
      id: 'kitsw-organizer',
      title: 'Technical Event Organizer',
      organization: 'KITS Warangal (KITSW)',
      date: '10/2025',
      summary: 'Led a 45-member organizing team for technical workshops, increasing student participation by 40%.',
      badge: '45-Member Team',
    },
  ],
  certifications: [
    {
      id: 'nptel-java',
      title: 'Java Programming',
      issuer: 'NPTEL',
      credentialId: '',
      date: '04/2025',
      verificationUrl: '',
      certificateImage: '',
      status: 'verified',
      visible: true,
      notes: 'NPTEL Certified — Java Programming.',
    },
    {
      id: 'ethical-hacking',
      title: 'Ethical Hacking Certification',
      issuer: '',
      credentialId: '',
      date: '',
      verificationUrl: '',
      certificateImage: '',
      status: 'editable_placeholder',
      visible: false,
      notes: 'Hidden until complete credential details are provided.',
    },
  ],
  problemSolving: {
    title: 'Problem Solving',
    summary: 'Algorithmic problem solving and core data structures implemented in Java.',
    tags: ['Java', 'Data Structures & Algorithms'],
    repositoryUrl: 'https://github.com/Venkatreddy71/DSA',
    leetcodeUrl: 'https://leetcode.com/u/4LIQemzocC/',
  },
};
