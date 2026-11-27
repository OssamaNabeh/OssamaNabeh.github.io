// level: 'academic'   = studied as a university subject / concept
//        'foundation' = solid working foundation from coursework & projects
//        'practical'  = hands-on tool used while building things
//        'learning'   = currently learning
// Edit levels honestly as your experience grows — no percentages by design.
export const levels = {
  academic: { label: 'Academic', hint: 'Studied as a concept in coursework' },
  foundation: { label: 'Foundation', hint: 'Working foundation from coursework & projects' },
  practical: { label: 'Hands-on', hint: 'Used hands-on in projects' },
  learning: { label: 'Learning', hint: 'Currently learning' },
}

export const skillCategories = [
  {
    icon: 'Braces',
    title: 'Programming Languages',
    skills: [
      { name: 'Python', level: 'foundation' },
      { name: 'C++', level: 'foundation' },
      { name: 'JavaScript', level: 'foundation' },
      { name: 'C#', level: 'foundation' },
    ],
  },
  {
    icon: 'Binary',
    title: 'Computer Science Foundations',
    skills: [
      { name: 'Data Structures', level: 'academic' },
      { name: 'Algorithms', level: 'academic' },
      { name: 'Object-Oriented Programming', level: 'academic' },
      { name: 'Problem Solving', level: 'academic' },
      { name: 'Software Design Fundamentals', level: 'academic' },
    ],
  },
  {
    icon: 'Brain',
    title: 'AI & Machine Learning',
    skills: [
      { name: 'Machine Learning', level: 'academic' },
      { name: 'Deep Learning', level: 'academic' },
      { name: 'AI Fundamentals', level: 'academic' },
      { name: 'Model Training Fundamentals', level: 'academic' },
      { name: 'Model Evaluation Fundamentals', level: 'academic' },
    ],
  },
  {
    icon: 'BarChart3',
    title: 'Data Science',
    skills: [
      { name: 'Data Analysis', level: 'academic' },
      { name: 'Data Visualization', level: 'academic' },
      { name: 'Data Integration', level: 'academic' },
      { name: 'NumPy', level: 'foundation' },
      { name: 'Pandas', level: 'foundation' },
      { name: 'Scikit-learn', level: 'foundation' },
    ],
  },
  {
    icon: 'Globe',
    title: 'Web Development',
    skills: [
      { name: 'HTML5', level: 'practical' },
      { name: 'CSS3', level: 'practical' },
      { name: 'JavaScript', level: 'practical' },
      { name: 'React', level: 'learning' },
    ],
  },
  {
    icon: 'Wrench',
    title: 'Software Development & Tools',
    skills: [
      { name: 'Software Engineering Fundamentals', level: 'academic' },
      { name: 'Git', level: 'practical' },
      { name: 'GitHub', level: 'practical' },
      { name: 'VS Code', level: 'practical' },
      { name: 'SQL', level: 'foundation' },
    ],
  },
]

export const services = [
  { icon: 'Layout', title: 'Front-End Web Development', description: 'Building responsive, modern, and user-friendly web interfaces.' },
  { icon: 'Terminal', title: 'Python Development', description: 'Developing Python applications and programming solutions.' },
  { icon: 'Brain', title: 'AI & Machine Learning Projects', description: 'Working on academic and practical AI/ML applications.' },
  { icon: 'BarChart3', title: 'Data Analysis & Visualization', description: 'Organizing, analyzing, and visually presenting data.' },
  { icon: 'Layers', title: 'Software Development', description: 'Building structured applications with attention to functionality and maintainability.' },
  { icon: 'Smartphone', title: 'Responsive Website Development', description: 'Creating websites that adapt smoothly to desktop, tablet, and mobile devices.' },
]

export const interests = [
  { icon: 'Sparkles', title: 'Advanced Machine Learning', note: 'Going deeper than the fundamentals' },
  { icon: 'Network', title: 'Deep Learning Applications', note: 'Applying neural networks to real problems' },
  { icon: 'Bot', title: 'Intelligent Systems', note: 'Agents that perceive, plan and act' },
  { icon: 'Database', title: 'Data Engineering', note: 'Reliable pipelines behind the models' },
  { icon: 'Layers', title: 'Full-Stack Development', note: 'From interface to database' },
  { icon: 'Blocks', title: 'Software Architecture', note: 'Designing systems that last' },
  { icon: 'Route', title: 'Algorithms & Problem Solving', note: 'Thinking clearly under constraints' },
]
