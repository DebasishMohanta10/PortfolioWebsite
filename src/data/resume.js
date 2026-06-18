export const personal = {
  name: 'Debasish Mohanta',
  title: 'Data Analyst & Backend Developer',
  email: 'debasish2018rta@gmail.com',
  phone: '7325874586',
  location: 'Gurugram, Haryana, India',
  github: 'DebasishMohanta10',
  linkedin: 'debasishmohanta',
  courseraProfile: 'ff1bf6ce87edaa67538bedb7d926cc10',
  profileSummary:
    'Data Analyst with 2+ years of experience building SQL/Metabase reporting pipelines and production-grade REST APIs at a fintech startup. Proficient in Python, Django, and integrating AI capabilities using Google GenAI SDK, LlamaIndex, and OpenAI SDKs. Experienced in asynchronous task management with Celery and building document intelligence applications. Currently pursuing AWS Generative AI certification (expected Q3 2026).',
  rotatingTitles: ['Data Analyst', 'Backend Developer', 'AI Enthusiast'],
  stats: [
    { value: 2, suffix: '+', label: 'Years Experience' },
    { value: 10, suffix: '+', label: 'Dashboards Built' },
    { value: 5, suffix: '+', label: 'Projects Delivered' },
    { value: 12, suffix: '+', label: 'Technologies' },
  ],
};

export const experience = [
  {
    role: 'Data Analyst',
    company: 'Stride Fintree Private Limited',
    duration: 'Dec 2023 – Present',
    location: 'Gurgaon, Haryana',
    highlights: [
      'Designed and maintained 10+ SQL-based Metabase dashboards for real-time financial reporting, reducing manual reporting effort by ~4 hrs/week.',
      'Developed and deployed REST APIs using Django & Django REST Framework for GST data retrieval, financial statement parsing, and web summarisation.',
      'Built a Financial Statement Reader using Google Gemini API to classify documents (Balance Sheet / P&L) and generate structured business insights.',
      'Engineered a Stock Statement Reader that parses stock/inventory statements, extracts key metrics, and surfaces actionable analytics via API.',
      'Implemented asynchronous background task pipelines with Celery for processing large financial datasets without blocking API response cycles.',
      'Integrated LlamaIndex for document indexing and retrieval workflows enabling semantic search over uploaded financial documents.',
      'Automated corporate data retrieval by validating PAN, CIN, and GSTIN inputs and executing async API calls to aggregate public internet data into business insights.',
      'Collaborated on end-to-end data pipeline engineering for GST and financial summaries, transforming raw datasets into end-user-facing reports.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'Lovely Professional University',
    duration: 'Jun 2020 – Jun 2024',
    location: 'Phagwara, India',
  },
  {
    degree: 'Senior Secondary Schooling',
    institution: 'Lord Buddha Public School',
    duration: 'May 2018 – May 2020',
    location: 'Kota, India',
  },
  {
    degree: 'Higher Secondary Schooling',
    institution: 'Rtapalli Vidyapitha',
    duration: 'May 2013 – May 2018',
    location: 'Khurdha, India',
  },
];

export const skillCategories = [
  {
    title: 'Data & Analytics',
    icon: 'FaChartBar',
    skills: ['SQL', 'Metabase', 'Polars', 'Pandas', 'Excel', 'Data Visualisation', 'Reporting'],
  },
  {
    title: 'Back-end Development',
    icon: 'FaServer',
    skills: ['Python', 'Django', 'Django REST Framework', 'REST APIs', 'Celery', 'Redis', 'Serializers', 'Routing'],
  },
  {
    title: 'AI / Gen AI',
    icon: 'FaBrain',
    skills: ['Google Gemini API', 'Google ADK', 'LlamaIndex', 'OpenAI SDK', 'Google GenAI SDK', 'LiteLLM', 'Prompt Engineering'],
  },
  {
    title: 'Frontend',
    icon: 'FaCode',
    skills: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'React (Hooks, Props, State)', 'Vue 3 (Directives)'],
  },
  {
    title: 'Databases',
    icon: 'FaDatabase',
    skills: ['MySQL', 'PostgreSQL', 'SQLite'],
  },
  {
    title: 'DevOps & Tools',
    icon: 'FaTools',
    skills: ['Git', 'GitHub', 'Linux', 'Insomnia', 'Postman', 'Docker (basic)'],
  },
];

export const networking = ['OSI Model', 'TCP/IP', 'REST Architecture'];

export const projects = [
  {
    title: 'Financial Statement Reader',
    tech: ['Python', 'Django', 'Google GenAI SDK', 'LlamaIndex', 'Celery'],
    bullets: [
      'Users upload financial documents (Balance Sheet, P&L) which are classified by a Gemini-powered classifier.',
      'LlamaIndex indexes document content enabling semantic Q&A over financial data.',
      'Generates structured business insights including ratio analysis and year-on-year comparisons.',
    ],
  },
  {
    title: 'Stock Statement Reader',
    tech: ['Python', 'Django REST Framework', 'Celery', 'Pandas', 'Google Gemini API'],
    bullets: [
      'Developed an API to ingest stock/inventory statements in PDF or Excel format.',
      'Extracted key inventory metrics (opening/closing stock, turnover ratios) using Pandas pipelines.',
      'Used Gemini API to generate natural-language summaries and anomaly flags from parsed data.',
    ],
  },
  {
    title: 'GST, Financials & Web Summary',
    tech: ['Python', 'Django REST Framework', 'Async Python', 'Celery', 'GenAI SDK'],
    bullets: [
      'Validated and parsed PAN, CIN, and GSTIN inputs for corporate data retrieval workflows.',
      'Executed asynchronous API calls to scrape and aggregate public internet data into business insights.',
      'Engineered data pipelines for Financials and GST Summaries, processing datasets into comprehensive reports.',
    ],
  },
];

export const resumeCertifications = [
  { name: 'Meta Back-End Developer Professional Certification', issuer: 'Meta', platform: 'Coursera' },
  { name: 'React Basics', issuer: 'Meta', platform: 'Coursera' },
  { name: 'Python3 Programming', issuer: 'University of Michigan', platform: 'Coursera' },
  { name: 'Developing Applications with SQL, Databases, and Django', issuer: 'IBM', platform: 'Coursera' },
  { name: 'Microsoft Future Ready: Developing Applications Using JavaScript', issuer: 'CloudSwyft Global Systems, Inc.', platform: 'Microsoft' },
];

export const awards = [
  {
    title: 'Meta Back-End Developer Badge',
    issuer: 'Meta',
    description: 'Completed the course series of Meta Backend Developer Certification, hosted by Coursera and developed by Meta experts, to prepare for an entry-level role as a back-end developer.',
  },
  {
    title: 'Kavach Hackathon (University Level)',
    issuer: 'AICTE',
    description: 'Led a team of 5 members to build a Fake News Detection Web App. Cleared the University Level of this 2-day hackathon and got nominated for National Level.',
  },
];
