export interface NavItem {
  label: string;
  href: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  detail: string;
  track: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  iconName: 'code' | 'layout' | 'palette' | 'database' | 'cpu' | 'git';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  techFocus: string[];
  githubUrl: string;
  isPlaceholderUrl: boolean;
  imageSrc: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
}

export const PROFILE = {
  name: 'Amrutha K.T',
  role: 'Aspiring Web Developer | AIML Student',
  intro:
    "Hello! I'm Amrutha, a passionate technology student who enjoys building creative and useful web applications. I love learning new technologies and developing solutions to real-world problems.",
  profileImage: '/src/assets/images/amrutha_profile_illustration_1796379419108.jpg',
  profileImageAlt:
    'Editorial illustration of Amrutha K.T holding a laptop surrounded by subtle web and AI/ML geometry',
  githubUrl: 'https://github.com/amruthakt',
  linkedinUrl: 'https://www.linkedin.com',
  linkedinDisplay: 'LinkedIn Profile (Placeholder URL)',
  emailAddress: 'amrutha.kt@example.com',
  emailNote: 'Placeholder email until actual address is provided',
  resumePath: '/resume.pdf',
  resumeFileName: 'Amrutha_KT_Resume.pdf',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_PARAGRAPHS: string[] = [
  'I am a Computer Science diploma graduate currently pursuing a Bachelor of Engineering in Artificial Intelligence and Machine Learning at REVA University through lateral entry.',
  'My academic journey bridges foundational computer science engineering with modern AI and machine learning concepts. Alongside my coursework, I am deeply interested in web development, programming, and structured problem-solving.',
  'I enjoy turning practical ideas into clean, responsive interfaces and well-organized software systems—continuously strengthening my skills across Python, Java, web technologies, and database management.',
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'be-aiml',
    degree: 'B.E. in Artificial Intelligence and Machine Learning',
    institution: 'REVA University',
    detail: '3rd Semester (Lateral Entry)',
    track: 'Undergraduate Engineering',
  },
  {
    id: 'diploma-cse',
    degree: 'Diploma in Computer Science and Engineering',
    institution: 'Karnataka',
    detail: 'Computer Science Foundation',
    track: 'Technical Diploma',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {
    id: 'python',
    name: 'Python',
    category: 'Programming & AI/ML',
    description:
      'Writing clean, readable scripts and building foundational logic for problem-solving and AI/ML coursework.',
    highlights: ['Core Syntax', 'Problem Solving', 'Data Structures'],
    iconName: 'code',
  },
  {
    id: 'html',
    name: 'HTML',
    category: 'Web Structure',
    description:
      'Crafting semantic, accessible document structures that form reliable foundations for modern web applications.',
    highlights: ['Semantic Markup', 'Forms', 'Accessibility'],
    iconName: 'layout',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'Visual Styling',
    description:
      'Designing responsive layouts, clean typography hierarchies, and cohesive visual systems across screen sizes.',
    highlights: ['Responsive Grid', 'Flexbox', 'UI Styling'],
    iconName: 'palette',
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'Data Management',
    description:
      'Structuring relational tables, managing data integrity, and designing organized schemas for student and booking systems.',
    highlights: ['Relational Design', 'SQL Queries', 'Normalization'],
    iconName: 'database',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'Object-Oriented Programming',
    description:
      'Applying object-oriented principles, modular classes, and algorithmic thinking to build structured software.',
    highlights: ['OOP Concepts', 'Modular Code', 'Core Libraries'],
    iconName: 'cpu',
  },
  {
    id: 'git-github',
    name: 'Git and GitHub',
    category: 'Version Control',
    description:
      'Tracking project history, managing branches, and organizing collaborative repositories for coursework and personal builds.',
    highlights: ['Commits & Branches', 'Repositories', 'Collaboration'],
    iconName: 'git',
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: 'student-management-system',
    title: 'Student Management System',
    category: 'Web Application · Academic Administration',
    description:
      'A web application designed to manage student information, attendance and academic records.',
    features: [
      'Student dashboard',
      'Student information management',
      'Attendance tracking',
      'Academic records',
      'Reports',
    ],
    techFocus: ['HTML', 'CSS', 'DBMS', 'Web UI'],
    githubUrl: 'https://github.com/amruthakt#student-management-system',
    isPlaceholderUrl: true,
    imageSrc: '/src/assets/images/project_student_dashboard_1796379417742.jpg',
    imageAlt:
      'Preview illustration of the Student Management System dark interface showing attendance and student records',
  },
  {
    id: 'football-ticket-booking-system',
    title: 'Football Ticket Booking System',
    category: 'Web Application · Event Booking',
    description:
      'A web application designed to simplify football match ticket booking.',
    features: [
      'Match information',
      'Ticket booking interface',
      'User-friendly navigation',
      'Booking management',
    ],
    techFocus: ['HTML', 'CSS', 'JavaScript', 'DBMS'],
    githubUrl: 'https://github.com/amruthakt#football-ticket-booking-system',
    isPlaceholderUrl: true,
    imageSrc: '/src/assets/images/project_football_tickets_1796379419532.jpg',
    imageAlt:
      'Preview illustration of the Football Ticket Booking System displaying stadium seating layout and match pass cards',
  },
];

export const CERTIFICATIONS_LIST: CertificationItem[] = [
  {
    id: 'cert-python',
    title: 'Python',
    issuer: 'Infosys',
    focus: 'Programming fundamentals, control flow, and Python problem-solving',
  },
  {
    id: 'cert-java',
    title: 'Java',
    issuer: 'Verified Coursework',
    focus: 'Object-oriented programming principles and structured application logic',
  },
  {
    id: 'cert-css',
    title: 'CSS',
    issuer: 'Verified Coursework',
    focus: 'Responsive layouts, visual styling, and modern web presentation',
  },
];
