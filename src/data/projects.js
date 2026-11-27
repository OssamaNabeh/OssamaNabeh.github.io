// EDIT ME â€” set `github` and `demo` to real URLs when available.
// Leave as '' to show a disabled "coming soon" button (no fake links).
// `visual` selects the generated thumbnail artwork in components/ProjectVisual.jsx.
export const projects = [
  {
    id: 'autonomous-navigation',
    number: '01',
    title: 'Autonomous Vehicle Navigation',
    category: 'Artificial Intelligence / Search Algorithms',
    visual: 'grid',
    description:
      'An autonomous vehicle navigation simulation designed to explore intelligent pathfinding through a city grid. The system models different road conditions and movement costs while using search algorithms to determine efficient routes.',
    highlights: ['Grid-based environment', 'Search algorithms', 'Weighted path costs', 'Obstacle handling', 'Autonomous navigation logic'],
    tech: ['Python', 'Artificial Intelligence', 'Search Algorithms'],
    github: '',
    demo: '',
  },
  {
    id: 'quiz-grading-system',
    number: '02',
    title: 'Online Quiz & Grading System',
    category: 'Software Engineering / Application Development',
    visual: 'quiz',
    description:
      'A structured online examination and grading platform designed to support teachers and students through question management, exam generation, attempt control, and grading workflows.',
    highlights: ['Question bank management', 'Exam generation', 'Teacher-controlled grading visibility', 'Attempt management', 'Database integration', 'Structured software architecture'],
    tech: ['Python', 'SQL', 'Software Engineering'],
    github: 'https://github.com/OssamaNabeh/Software-Online-Quiz-Auto-Grading-System',
    demo: '',
  },
  {
    id: 'smart-library',
    number: '03',
    title: 'Smart Library Management System',
    category: 'Software Development / Web Application',
    visual: 'library',
    description:
      'A library management application designed to simplify book administration, inventory tracking, book searching, and reservation management.',
    highlights: ['Book management', 'Inventory tracking', 'Search functionality', 'Reservation workflow', 'Database management', 'User-friendly interface'],
    tech: ['JavaScript', 'HTML', 'CSS', 'Database'],
    github: '',
    demo: '',
  },
]

// "View All Projects" link â€” set to your GitHub repositories page, e.g.
// 'https://github.com/your-username?tab=repositories'. Falls back to profile.github.
export const allProjectsUrl = ''

// More work from GitHub (descriptions taken from the repositories themselves).
export const moreProjects = [
  {
    title: 'RestoFlow',
    description: 'Multi-tenant restaurant management & direct ordering platform for Egypt & MENA — FastAPI, Next.js RTL, ESC/POS print bridge, AI suite.',
    tech: ['Python', 'FastAPI', 'Next.js'],
    github: 'https://github.com/OssamaNabeh/RestoFlow',
  },
  {
    title: 'MedCore Hospital Management',
    description: 'Modern hospital management system with a healthcare dashboard UI built with HTML5, CSS3 and vanilla JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/OssamaNabeh/medcore-hospital-management-system',
  },
  {
    title: 'National Club BI Dashboard',
    description: 'Executive sports & financial business-intelligence dashboard built with AmCharts 5 and JavaScript (2020–2025 analytics).',
    tech: ['JavaScript', 'AmCharts 5', 'Data Visualization'],
    github: 'https://github.com/OssamaNabeh/national-club-bi-dashboard',
  },
  {
    title: 'Vestiti',
    description: 'Responsive luxury fashion e-commerce platform built with ASP.NET Core 8 Razor Pages, Entity Framework Core and SQLite.',
    tech: ['C#', 'ASP.NET Core', 'SQLite'],
    github: 'https://github.com/OssamaNabeh/vestiti',
  },
]