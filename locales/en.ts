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
        'Engineering student at Polytech Nice Sophia seeking an internship or apprenticeship in electronics and embedded systems, in industry or R&D.',
    },
    portfolio: {
      title: 'Mehdi Mamdouh – Electronics and embedded systems projects',
      description:
        'My electronics, robotics and web projects, with prototype photos, hardware details and source code.',
    },
    contact: {
      title: 'Contact Mehdi Mamdouh',
      description:
        'Get in touch about an internship or apprenticeship, one of my builds or an idea for a project.',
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
      'Engineering student at Polytech Nice Sophia and FabLab manager at Université Côte d’Azur, I design electronic devices from the breadboard to the code. I’m looking for an internship or a work-study position in embedded systems.',
    heroBtn: 'See my projects',
    cvBtn: 'Download my CV',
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
    metrics: 'Key figures',
    inAction: 'In action',
    schematic: 'Schematic and PCB',
    enlargeSchematic: 'Enlarge schematic',
    videoTitle: 'Prototype video',
  },
  // Contact
  contact: {
    title: 'Get in touch',
    subtitle:
      'Get in touch about an internship or apprenticeship, a question about one of my builds or an idea for a project.',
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
    responseTime: 'I usually reply within 48 hours.',
    error: 'An error occurred. Please try again.',
  },
  // CV
  cv: {
    download: 'Download CV (PDF)',
    print: 'Print',
    role: 'Engineering student',
    objective: 'Seeking an internship or apprenticeship',
    bio: 'I’m a first-year engineering student at Polytech Nice Sophia, looking for an internship or apprenticeship in industry or R&D. My projects combine electronic design, embedded programming and rapid prototyping. I’m also interested in connected devices and full-stack web development.',
    skills: 'Skills',
    languages: 'Languages',
    interests: 'Interests',
    interestsList: 'Photography, cycling and painting.',
    licenseType: 'Driving licence (category B)',
    experience: 'Work experience',
    education: 'Education',
    skillCategories: [
      { category: 'Programming', items: 'C/C++, Python, VHDL and assembly language.' },
      { category: 'Web development', items: 'HTML, CSS, JavaScript, Next.js and React.' },
      { category: 'Embedded systems and IoT', items: 'ESP32, Arduino, MQTT and PlatformIO.' },
      { category: 'Tools', items: 'Git, Linux, Fusion 360 and G-code.' },
      {
        category: 'Digital fabrication',
        items: 'CNC machining, 3D printing (FDM and SLA), laser cutting and engraving.',
      },
    ],
    languagesList: [
      { name: 'Arabic', level: 'Native language' },
      { name: 'French', level: 'C2' },
      { name: 'English', level: 'B2' },
    ],
    experiences: [
      {
        role: 'FabLab manager',
        company: 'FabLab UniCA · Université Côte d’Azur',
        location: 'Nice',
        period: 'Since 2023',
        tasks: [
          'Welcome visitors, schedule sessions and supervise the workshop.',
          'Train users in CNC machining, 3D printing and laser cutting.',
          'Design parts in Fusion 360 and program CNC machines in G-code.',
          'Maintain and repair equipment and help students build their projects.',
          'Completed STMicroelectronics training on the NUCLEO-N657X0-Q board.',
        ],
      },
    ],
    projectsHeading: 'Engineering projects',
    projects: [
      {
        title: 'Connected weather station',
        description:
          'An ESP32-S3 displays live weather readings on an OLED screen. GPS provides the location and synchronises the clock.',
      },
      {
        title: 'TrailNav GPS Companion',
        description:
          'Open-source GPS for cycling and trail running (ESP32-S3, IMU, SD card). TFT_eSprite double buffering refreshes the compass and gauges on the SPI TFT screen.',
      },
      {
        title: 'Fall Guard',
        description:
          'An accelerometer detects movements associated with a fall. The prototype can then send an SOS alert with the GPS location.',
      },
      {
        title: 'IA-Cam',
        description:
          'OpenCV detects a face in the ESP32-CAM video stream. A Python script controls the servos to keep the face in the frame.',
      },
      {
        title: 'Steganography in WAV files',
        description:
          'A C program hides data in the least significant bits (LSBs) of audio samples.',
      },
      {
        title: 'Four-wheel-drive robot',
        description:
          'A mobile app controls the robot over Bluetooth. An Arduino drives the DC motors through an H-bridge.',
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
    easterEggText: 'You found the easter egg. I like curious people.',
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
