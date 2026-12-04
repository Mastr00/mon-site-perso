import type { Translations } from '../types';

export const en: Translations = {
  seo: {
    home: {
      title: 'Mehdi Mamdouh – Electronics and embedded systems',
      description:
        'I study electronics and embedded systems at Polytech Nice Sophia. My ESP32 builds include a cycling GPS and a weather station.',
    },
    cv: {
      title: 'Mehdi Mamdouh – Engineering student CV',
      description:
        'Electronics and embedded systems student seeking a job alongside my studies. Experience in hospitality, retail and managing the UniCA FabLab.',
    },
    portfolio: {
      title: 'Mehdi Mamdouh – Electronics and embedded systems projects',
      description:
        'My electronics, robotics and web projects, with prototype photos, hardware details and source code.',
    },
    contact: {
      title: 'Contact Mehdi Mamdouh',
      description: 'Get in touch about a student job, one of my builds or an idea for a project.',
    },
  },
  // Navigation
  nav: {
    home: 'Home',
    portfolio: 'Projects',
    cv: 'CV',
    blog: 'Blog',
    contact: 'Contact',
    dashboard: 'Dashboard',
    login: 'Login',
    logout: 'Logout',
    navigation: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    lightTheme: 'Use light theme',
    darkTheme: 'Use dark theme',
  },
  // Home Page
  home: {
    discipline: 'Electronics & embedded systems',
    intro:
      'I study electronics and embedded systems at Polytech Nice Sophia. On my workbench, I’ve built a cycling GPS and a weather station using the ESP32.',
    heroBtn: 'See my projects',
    contactBtn: 'Get in touch',
    trailCaption: 'Breadboard prototype',
    screenNote: '2″ TFT display',
    trailAlt:
      'The TrailNav prototype with its display, antenna and jumper wires connected to a breadboard.',
    selection: 'Selected projects',
    allProjects: 'All projects',
  },
  // Portfolio
  portfolio: {
    title: 'My projects',
    subtitle: 'From the first prototype to the source code, here’s what I’ve built.',
    filterAll: 'All',
    viewProject: 'View Project',
    sourceCode: 'Source code',
    madeWith: 'Made with:',
    idea: 'Where it started',
    challenges: 'The challenges',
    solution: 'How it works',
    hardware: 'Hardware and tools',
    back: 'Back to projects',
    result: 'project',
    results: 'projects',
    enlarge: 'Enlarge photo',
    closePhoto: 'Close photo',
    notFound: 'Project not found',
    demo: 'View demo',
    photoUnavailable: 'Photo unavailable',
    filterLabel: 'Filter projects',
    embedded: 'Embedded',
    empty: 'There are no projects in this selection.',
  },
  // Contact
  contact: {
    title: 'Get in touch',
    subtitle:
      'Get in touch about a student job, a question about one of my builds or an idea for a project.',
    nameLabel: 'Your name',
    namePlaceholder: 'Your name',
    nameRequired: 'Name is required.',
    emailLabel: 'Your email',
    emailInvalid: 'Invalid email address.',
    subjectLabel: 'Subject',
    subjectPlaceholder: 'What is this about?',
    subjectRequired: 'Subject is required.',
    messageLabel: 'Your message',
    messagePlaceholder: 'Describe your project or ask a question...',
    messageRequired: 'Message is required.',
    sendBtn: 'Send Message',
    sending: 'Sending...',
    successTitle: 'Message Sent!',
    successText: 'Thanks for your message. I’ll get back to you by email.',
    backHome: 'Back to Home',
    error: 'An error occurred. Please try again.',
  },
  // CV
  cv: {
    download: 'Download CV (PDF)',
    print: 'Print',
    subtitle: 'Engineering student at Polytech Nice Sophia',
    bio: 'I’m in the first year of the engineering programme in electronics and embedded systems. I’m looking for a student job that fits around my classes. I have experience in customer service and sales, work night shifts in room service in Cannes and manage the UniCA FabLab in Nice.',
    skills: 'Skills',
    languages: 'Languages',
    interests: 'Interests',
    interestsList: 'Photography, cycling, painting and building connected devices.',
    licenseType: 'Category B driving licence',
    experience: 'Work experience',
    education: 'Education',
    skillCategories: [
      {
        category: 'Customer service',
        items: 'Welcoming guests, room service, sales advice and handling special requests.',
      },
      {
        category: 'Digital fabrication',
        items: 'Fusion 360, 3D printing, CNC machining and laser cutting.',
      },
      { category: 'Programming', items: 'C/C++, Python, HTML, CSS and JavaScript.' },
      { category: 'Office software', items: 'Word, Excel and PowerPoint.' },
      {
        category: 'Personal skills',
        items: 'Adaptability, organisation, communication, independence and punctuality.',
      },
    ],
    languagesList: [
      { name: 'Arabic', level: 'Native language' },
      { name: 'French', level: 'C2' },
      { name: 'English', level: 'B2' },
    ],
    experiences: [
      {
        role: 'Night room service',
        company: 'Hôtel Martinez',
        location: 'Cannes',
        period: 'Since 2024',
        tasks: [
          'Prepare orders and deliver them to guest rooms, following hygiene and safety procedures.',
          'Handle special requests and take guests’ food allergies into account.',
        ],
      },
      {
        role: 'FabLab manager',
        company: 'FabLab UniCA · Université Côte d’Azur',
        location: 'Nice',
        period: 'Since 2023',
        tasks: [
          'Welcome visitors, schedule workshop sessions and supervise the space.',
          'Train users in CNC machining, 3D printing (FDM and SLA) and laser cutting.',
          'Maintain and repair equipment, check workshop safety and help students with their projects.',
        ],
      },
      {
        role: 'Guest services',
        company: 'K.T.I. Voyages',
        location: 'Casablanca and Marrakech',
        period: '2022',
        tasks: [
          'Welcomed travellers at Casablanca and Marrakech airports and helped with transport and accommodation.',
          'Coordinated guides and arranged transport.',
        ],
      },
      {
        role: 'Sales assistant',
        company: 'Grand Comptoir',
        location: 'Tangier',
        period: '2022',
        tasks: [
          'Received deliveries, tracked stock and liaised with suppliers.',
          'Advised customers and handled sales.',
        ],
      },
    ],
    educationList: [
      {
        degree: 'Engineering programme in electronics and embedded systems, year 1',
        school: 'Polytech Nice Sophia',
        year: '2026–2027',
        location: 'Sophia Antipolis',
      },
      {
        degree: 'Undergraduate studies in electronics, year 2',
        school: 'Université Côte d’Azur',
        year: '2024–2026',
        location: 'Nice',
      },
      {
        degree: 'Undergraduate studies in science and technology, year 1',
        school: 'Université Côte d’Azur',
        year: '2023–2024',
        location: 'Nice',
      },
    ],
  },
  // Footer
  footer: {
    email: 'Email',
    rights: 'All rights reserved.',
    by: 'by',
    easterEggTitle: 'Well done!',
    easterEggText: 'You found the secret easter egg! Curious mind, I like that. 😎',
    easterEggClose: 'Click anywhere to close',
    legal: 'Legal notice',
    privacy: 'Privacy',
  },
  // 404
  notFound: {
    title: 'Page not found',
    subtitle: "The page you're looking for doesn't exist or has been moved.",
    backHome: 'Back to Home',
  },
  // Dashboard
  dashboard: {
    greeting: 'Hello,',
    subtitle: "Here's your personal dashboard.",
  },
  // Common
  loading: 'Loading...',
  error: 'An error occurred',
};
