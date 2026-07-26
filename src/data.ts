import { Project, ExperienceItem, EducationItem, CertificationItem, SkillCategory, StatCard } from './types';

export const personalInfo = {
  fullName: 'Gobinath M',
  title: 'Software Developer & AI Enthusiast',
  subtitle: 'CSE Student | Data Science & Web Intern',
  email: 'gopisanthosh420@gmail.com',
  phone: '9843731552',
  location: 'Tiruppur, Tamil Nadu, India',
  github: 'https://github.com/GOBINATH3816',
  linkedin: 'https://www.linkedin.com/in/gobinath-m-764b652a2/',
  leetcode: 'https://leetcode.com/u/gobinath_2001/',
  resumeUrl: '"C:\\Users\\DELL\\OneDrive\\Desktop\\GOBINATH_NEC-CSE (1).pdf"',
  avatarUrl: '/GOBI COAT PP.png',
  summary: 'Motivated Computer Science and Engineering student with deep interest in Web Development, Data Science, and Machine Learning. Eager to leverage technical expertise to build responsive applications and intelligent models, contributing to pioneering projects while expanding professional skills.',
  objective: 'To obtain a challenging position in a progressive organization where I can utilize my technical skills in web development, machine learning, and data analytics to deliver high-quality solutions, while continuously learning and evolving as a professional.',
};

export const educationList: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'Nandha Engineering College',
    location: 'Erode, Tamil Nadu',
    duration: 'Sep 2023 - Present',
    grade: '8.0 CGPA',
  },
  {
    degree: 'HSC - State Board',
    institution: 'Thirumurugan Matric Higher Secondary School',
    location: 'Tiruppur, Tamil Nadu',
    duration: 'Mar 2022 - May 2023',
    grade: '80%',
  },
];

export const experienceList: ExperienceItem[] = [
  {
    id: 'exp-web-intern',
    role: 'Web Development Intern',
    company: 'Elrafact Technologies Solutions',
    location: 'Coimbatore, Tamil Nadu',
    duration: 'June 2025 - July 2025',
    bullets: [
      'Gained solid foundational knowledge in web development concepts and modern responsive technologies.',
      'Developed and optimized standard web pages using semantic HTML, custom CSS, and vanilla JavaScript.',
      'Assisted the engineering team in testing, debugging, and cross-browser visual verification of websites.',
    ],
    type: 'internship',
  },
  {
    id: 'exp-ds-intern',
    role: 'Data Science Intern',
    company: 'Elrafact Technologies Solutions',
    location: 'Coimbatore, Tamil Nadu',
    duration: 'Dec 2024 - Jan 2025',
    bullets: [
      'Completed intensive training in Data Science workflows, Statistical Analysis, and Machine Learning theories.',
      'Gained hands-on experience in exploratory data analysis (EDA) using Python libraries like Pandas and Matplotlib.',
      'Designed and executed data preprocessing, cleansing, and multi-dimensional visualization pipelines.',
    ],
    type: 'internship',
  },
  {
    id: 'pub-stesi',
    role: 'Research Paper Presenter',
    company: 'STESI-2026, Manipal University Jaipur',
    location: 'Jaipur, Rajasthan',
    duration: '2026',
    bullets: [
      'Presented a peer-reviewed research paper titled "Email Spam Detection Using Deep Learning".',
      'Discussed advanced deep learning neural networks (ANNs) for textual classification with academic experts.',
    ],
    type: 'workshop',
  },
  {
    id: 'hack-nandha',
    role: 'Hackathon Competitor',
    company: 'National Level 24-Hour Hackathon\'26',
    location: 'Nandha Engineering College, Erode',
    duration: '2026',
    bullets: [
      'Participated in an intense 24-hour collaborative hackathon to build rapid-prototyped engineering solutions.',
      'Collaborated in a team of students to pitch, design, and code under tight time constraints.',
    ],
    type: 'other',
  },
];

export const projectsList: Project[] = [
  {
    id: 'proj-smart-garbage',
    title: 'Gym Management System',
    description: 'An automated computer vision model using YOLOv8 to detect, localize, and classify different types of waste materials in real-time, supporting ecological recycling.',
    longDescription: 'This project focuses on resolving community recycling errors by utilizing YOLOv8 computer vision. The model takes real-time camera feeds and identifies whether waste is organic, recyclable, plastic, or hazardous. It achieves high bounding box precision and is designed to integrate with automated waste disposal sorting chutes.',
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'PyTorch', 'Ultralytics'],
    category: 'ml',
    githubUrl: 'https://github.com/GOBINATH3816',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'proj-spam-detection',
    title: 'Email Spam Detection using ANN',
    description: 'A deep learning-based binary spam classifier leveraging an Artificial Neural Network (ANN) to classify inbound emails into safe or spam categories with high accuracy.',
    longDescription: 'Built using TensorFlow and Keras, this project leverages text pre-processing pipelines (TF-IDF vectorization, tokenization, stopword removal) coupled with dense neural network layers. It was presented as a research paper at STESI-2026 and featured on Nandha Innovation Day\'26.',
    technologies: ['Python', 'TensorFlow', 'Keras', 'NLTK', 'Pandas', 'Scikit-Learn'],
    category: 'ml',
    githubUrl: 'https://github.com/GOBINATH3816',
    image: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'proj-online-voting',
    title: 'Online Representative Voting System',
    description: 'A digital, secure web-based voting portal for electing class representatives, featuring real-time, tamper-proof vote counts and a clean, accessible interface.',
    longDescription: 'Created to digitize and speed up class elections, this app allows verified students to cast one anonymous vote per ballot. Features include administrative dashboards to manage candidates, verify student IDs, prevent double-voting, and instantly view graphical results.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'PHP', 'MySQL'],
    category: 'web',
    githubUrl: 'https://github.com/GOBINATH3816',
    image: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'proj-portfolio',
    title: 'Futuristic Developer Portfolio',
    description: 'A premium, highly interactive portfolio site detailing Gobinath\'s resume, certifications, experience, and projects using modern web animations.',
    longDescription: 'Designed with beautiful glassmorphism gradients, fluid scrolling, and fully responsive layouts. It acts as an interactive resume for recruiters to easily browse projects, view verified NPTEL certifications, and directly contact Gobinath.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Motion', 'Lucide Icons'],
    category: 'web',
    githubUrl: 'https://github.com/GOBINATH3816',
    liveUrl: 'https://gobinath3816-portfolio.netlify.app/',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
  },
];

export const certificationsList: CertificationItem[] = [
  {
    id: 'cert-nptel-forests',
    title: 'Forests and their Management (Silver Certification)',
    issuer: 'NPTEL | IIT Kanpur',
    date: '2025',
    credentialUrl: 'https://nptel.ac.in/',
    grade: 'Silver Elite',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cert-nptel-cloud',
    title: 'Cloud Computing',
    issuer: 'NPTEL | IIT Kharagpur',
    date: '2024',
    credentialUrl: 'https://nptel.ac.in/',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'cert-nptel-cyber',
    title: 'Cyber Security and Privacy',
    issuer: 'NPTEL | IIT Madras',
    date: '2024',
    credentialUrl: 'https://nptel.ac.in/',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
  },
];

export const skillsData: SkillCategory[] = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Python', percentage: 85, level: 'Advanced' },
      { name: 'Java', percentage: 70, level: 'Intermediate' },
      { name: 'C Language', percentage: 75, level: 'Intermediate' },
    ],
  },
  {
    title: 'Web Development',
    skills: [
      { name: 'HTML5 / CSS3', percentage: 90, level: 'Expert' },
      { name: 'JavaScript (ES6+)', percentage: 80, level: 'Advanced' },
      { name: 'React.js / TypeScript', percentage: 75, level: 'Advanced' },
    ],
  },
  {
    title: 'AI & Machine Learning',
    skills: [
      { name: 'YOLOv8 Object Detection', percentage: 85, level: 'Advanced' },
      { name: 'Artificial Neural Networks (ANN)', percentage: 80, level: 'Advanced' },
      { name: 'Data Preprocessing & EDA', percentage: 85, level: 'Advanced' },
      { name: 'TensorFlow & Keras', percentage: 75, level: 'Advanced' },
    ],
  },
  {
    title: 'Databases & Tools',
    skills: [
      { name: 'MySQL / SQL', percentage: 80, level: 'Advanced' },
      { name: 'VS Code & Git/GitHub', percentage: 85, level: 'Advanced' },
      { name: 'Tableau Data Visualization', percentage: 70, level: 'Intermediate' },
    ],
  },
];

export const statCards: StatCard[] = [
  { label: 'Projects Completed', value: 4, suffix: '+', iconName: 'FolderCode' },
  { label: 'NPTEL Certifications', value: 3, iconName: 'Award' },
  { label: 'Industry Internships', value: 2, iconName: 'Briefcase' },
  { label: 'Skills Learned', value: 12, suffix: '+', iconName: 'Terminal' },
];
