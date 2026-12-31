export interface AgentDefinition {
  id: 'kai' | 'nova' | 'zed' | 'mira' | 'rex' | 'vex';
  name: string;
  role: string;
  color: string;
  bgTint: string;
  initialX: number;
  initialY: number;
}

export const AGENTS: AgentDefinition[] = [
  {
    id: 'kai',
    name: 'KAI',
    role: 'LAYOUT',
    color: '#3B82F6',
    bgTint: 'rgba(59, 130, 246, 0.08)',
    initialX: 120,
    initialY: 160,
  },
  {
    id: 'nova',
    name: 'NOVA',
    role: 'TYPE',
    color: '#A855F7',
    bgTint: 'rgba(168, 85, 247, 0.08)',
    initialX: 880,
    initialY: 130,
  },
  {
    id: 'vex',
    name: 'VEX',
    role: 'MEDIA',
    color: '#06B6D4',
    bgTint: 'rgba(6, 182, 212, 0.08)',
    initialX: 600,
    initialY: 220,
  },
  {
    id: 'mira',
    name: 'MIRA',
    role: 'UI',
    color: '#F59E0B',
    bgTint: 'rgba(245, 158, 11, 0.08)',
    initialX: 280,
    initialY: 500,
  },
  {
    id: 'rex',
    name: 'REX',
    role: 'DATA',
    color: '#EC4899',
    bgTint: 'rgba(236, 72, 153, 0.08)',
    initialX: 1080,
    initialY: 420,
  },
  {
    id: 'zed',
    name: 'ZED',
    role: 'MOTION',
    color: '#10B981',
    bgTint: 'rgba(16, 185, 129, 0.08)',
    initialX: 520,
    initialY: 640,
  },
];

export const AGENT_MAP = Object.fromEntries(AGENTS.map((a) => [a.id, a])) as Record<
  AgentDefinition['id'],
  AgentDefinition
>;

export const PROFILE = {
  initials: 'SA',
  name: 'SHAIK AMEER',
  firstName: 'SHAIK',
  lastName: 'AMEER',
  role: 'AI & DATA SCIENCE STUDENT · PYTHON & ANALYTICS',
  location: 'ONGOLE, AP',
  availability: 'OPEN FOR EARLY-CAREER ROLES',
  email: '24491a54j1@qiscet.edu.in',
  phone: '6303132277',
  bytexlUrl: 'https://app.bytexl.ai/@shaikameer-1727878172545',
  githubUrl: 'https://github.com/shaikameerars456-code/ameer45',
  bio: 'B.Tech student at QIS pursuing Artificial Intelligence & Data Science (AI&DS), graduating in 2028. Verified Python proficiency on byteXL (Score 735 · Rank 976 in QIS), focused on data cleaning, analysis, and visual reporting.',
  heroStats: [
    { value: '735', label: 'BYTEXL SCORE' },
    { value: '10', label: '10TH CGPA' },
    { value: '2028', label: 'B.TECH GRAD' },
  ],
};

export interface ProjectItem {
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  highlights: string[];
  stack: string[];
  metric: string;
  metricLabel: string;
  schematic: 'canvas' | 'pipeline' | 'tokens' | 'terminal';
  liveUrl: string;
  repoUrl: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    title: 'DATA CLEANING PIPELINE',
    category: 'EDU_SKILLS ACADEMY · PYTHON',
    year: '2026',
    description:
      'Designed automated data-cleaning and transformation workflows in Python to standardize raw datasets and prepare them reliably for downstream analysis.',
    highlights: [
      'Handled missing values using structured imputation and drop strategies',
      'Detected and removed duplicate entries across tabular datasets',
      'Normalized inconsistent formatting errors using Pandas and NumPy',
    ],
    stack: ['Python', 'Pandas', 'NumPy', 'Data Cleaning', 'ETL'],
    metric: 'AUTO',
    metricLabel: 'CLEANING FLOW',
    schematic: 'pipeline',
    liveUrl: 'https://github.com/shaikameerars456-code/ameer45',
    repoUrl: 'https://github.com/shaikameerars456-code/ameer45',
  },
  {
    index: '02',
    title: 'DATASET EDA & POWER BI',
    category: 'DATA ANALYTICS & REPORTING',
    year: '2026',
    description:
      'Analyzed structured datasets to surface meaningful patterns, correlations, and outliers, translating raw numbers into concise visual reports.',
    highlights: [
      'Performed exploratory data analysis on structured multi-column tables',
      'Identified key correlations, trends, and statistical outliers',
      'Summarized analytical findings into clear, decision-ready Power BI reports',
    ],
    stack: ['Power BI', 'Python', 'Pandas', 'NumPy', 'EDA'],
    metric: 'VISUAL',
    metricLabel: 'INSIGHT REPORTS',
    schematic: 'canvas',
    liveUrl: 'https://github.com/shaikameerars456-code/ameer45',
    repoUrl: 'https://github.com/shaikameerars456-code/ameer45',
  },
  {
    index: '03',
    title: 'JOY OF COMPUTING',
    category: 'SWAYAM NPTL CERTIFICATION',
    year: '2026',
    description:
      'Completed "The Joy of Computing Using Python" through SWAYAM NPTL, strengthening algorithmic thinking, problem decomposition, and core Python fluency.',
    highlights: [
      'Certified by SWAYAM NPTL in October 2026',
      'Credential ID: NOC26CS136S1188207022',
      'Reinforced foundational programming, logic, and computational thinking',
    ],
    stack: ['Python', 'SWAYAM NPTL', 'Algorithms', 'Problem Solving'],
    metric: 'OCT 26',
    metricLabel: 'NPTL CERTIFIED',
    schematic: 'tokens',
    liveUrl: 'https://app.bytexl.ai/@shaikameer-1727878172545',
    repoUrl: 'https://github.com/shaikameerars456-code/ameer45',
  },
  {
    index: '04',
    title: 'BYTEXL & GITHUB',
    category: 'VERIFIED CODING PROFILE',
    year: '2026',
    description:
      'Demonstrated verified Python proficiency on byteXL alongside public GitHub code repositories tracking coursework, analytics practice, and projects.',
    highlights: [
      'byteXL Score: 735 with Rank 976 inside QIS',
      'Verified Python skill credential on byteXL platform',
      'Active GitHub workspace: shaikameerars456-code/ameer45',
    ],
    stack: ['Python', 'byteXL', 'Git', 'GitHub'],
    metric: '735',
    metricLabel: 'BYTEXL SCORE',
    schematic: 'terminal',
    liveUrl: 'https://app.bytexl.ai/@shaikameer-1727878172545',
    repoUrl: 'https://github.com/shaikameerars456-code/ameer45',
  },
];

export const TECH_MARQUEE_PRIMARY = [
  'PYTHON',
  'PANDAS',
  'NUMPY',
  'POWER BI',
  'DATA ANALYTICS',
  'AI & DATA SCIENCE',
  'DATA CLEANING',
  'VISUAL REPORTING',
  'BYTEXL VERIFIED',
  'GITHUB',
];

export const TECH_MARQUEE_SECONDARY = [
  'QIS — AI&DS 2028',
  'SWAYAM NPTL CERTIFIED',
  'SCORE 735 · RANK 976',
  'EXPLORATORY ANALYSIS',
  'CORRELATIONS & OUTLIERS',
  'STRUCTURED DATASETS',
  'ONGOLE, ANDHRA PRADESH',
  'EARLY-CAREER READY',
];

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  tag: string;
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'OCT 2026',
    role: 'THE JOY OF COMPUTING USING PYTHON',
    company: 'SWAYAM NPTL',
    location: 'ONLINE CERTIFICATION',
    summary:
      'Earned NPTL course certification (ID: NOC26CS136S1188207022), deepening core Python programming and computational problem-solving foundations.',
    tag: 'CERTIFICATION',
  },
  {
    period: 'JUN 2026 — SEP 2026',
    role: 'DATA ANALYTICS WITH PYTHON & POWER BI',
    company: 'EDU_SKILLS ACADEMY',
    location: 'ONLINE',
    summary:
      'Designed automated data-cleaning and transformation workflows in Python (Pandas, NumPy) for missing values, duplicates, and formatting errors; analyzed structured datasets into concise visual reports.',
    tag: 'TRAINING',
  },
  {
    period: 'AUG 2024 — JUN 2028',
    role: 'B.TECH — AI & DATA SCIENCE (AIDS)',
    company: 'QIS COLLEGE',
    location: 'ONGOLE, ANDHRA PRADESH',
    summary:
      'Pursuing undergraduate degree in Artificial Intelligence & Data Science with 7.0 CGPA and verified Python proficiency on byteXL (Score 735 · Rank 976 in QIS).',
    tag: '7.0 CGPA',
  },
  {
    period: 'MAR 2021 — APR 2023',
    role: 'INTERMEDIATE — MPC',
    company: 'SRI VIKAS JR COLLEGE',
    location: 'DACHPALLI',
    summary:
      'Built strong analytical fundamentals in Mathematics, Physics, and Chemistry preparing for engineering and data science studies.',
    tag: 'INTERMEDIATE',
  },
  {
    period: 'FEB 2021',
    role: '10TH STANDARD',
    company: 'SCHOLAR SCHOOL',
    location: 'DACHPALLI',
    summary: 'Completed secondary education with a perfect 10 CGPA.',
    tag: '10 CGPA',
  },
];

export const EDUCATION_SKILLS = [
  {
    category: 'B.TECH (AI & DS)',
    primary: 'QIS — AIDS (Aug 2024 – Jun 2028)',
    secondary: 'Ongole, Andhra Pradesh · Artificial Intelligence & Data Science',
    meta: '7.0 CGPA',
  },
  {
    category: 'INTERMEDIATE',
    primary: 'MPC — Sri Vikas Jr College',
    secondary: 'Dachpalli · Mathematics, Physics & Chemistry',
    meta: '2021 — 2023',
  },
  {
    category: '10TH STANDARD',
    primary: 'Scholar School, Dachpalli',
    secondary: 'Secondary School Certificate · Perfect Grade Point',
    meta: '10 CGPA',
  },
  {
    category: 'VERIFIED SKILL',
    primary: 'Python (Verified on byteXL)',
    secondary: 'byteXL Score: 735 · Rank 976 in QIS',
    meta: 'VERIFIED',
  },
  {
    category: 'ANALYTICS STACK',
    primary: 'Pandas, NumPy, Power BI',
    secondary: 'Automated Data Cleaning, EDA, Correlations, Outliers & Visual Reporting',
    meta: 'HANDS-ON',
  },
  {
    category: 'CERTIFICATION',
    primary: 'The Joy of Computing Using Python',
    secondary: 'SWAYAM NPTL · Credential NOC26CS136S1188207022',
    meta: 'OCT 2026',
  },
];

export const PRINCIPLES = [
  {
    number: '01',
    title: 'CLEAN DATA FIRST',
    body: 'Good analysis starts with reliable inputs. I automate missing-value, duplicate, and formatting fixes before drawing a single conclusion.',
  },
  {
    number: '02',
    title: 'FIND THE SIGNAL',
    body: 'Structured datasets hide real stories. I look closely for patterns, correlations, and outliers that turn raw rows into insight.',
  },
  {
    number: '03',
    title: 'KEEP IT VISUAL',
    body: 'Complex findings should feel simple to read. Concise visual reports help teams understand trends and act with confidence.',
  },
  {
    number: '04',
    title: 'LEARN & VERIFY',
    body: 'From verified Python skills on byteXL to SWAYAM NPTL certification, I back every core skill with consistent hands-on practice.',
  },
];

export const SOCIALS = [
  {
    label: 'GITHUB',
    handle: 'shaikameerars456-code/ameer45',
    url: 'https://github.com/shaikameerars456-code/ameer45',
  },
  {
    label: 'BYTEXL PROFILE',
    handle: '@shaikameer · Score 735',
    url: 'https://app.bytexl.ai/@shaikameer-1727878172545',
  },
  {
    label: 'PHONE',
    handle: '+91 6303132277',
    url: 'tel:6303132277',
  },
  {
    label: 'LOCATION',
    handle: 'Ongole, Andhra Pradesh',
    url: '#about',
  },
];
