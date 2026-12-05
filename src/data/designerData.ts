export interface ArtworkItem {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  year: string;
  description: string;
  technique: string;
  colorPrimary: string;
  colorSecondary: string;
  aspect: string;
}

export interface DesignerProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'ai-creative' | 'design' | 'interactive';
  categoryLabel: string;
  year: string;
  src: string;
  alt: string;
  tagline: string;
  summary: string;
  tools: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  challenge?: string;
  process?: string;
  outcome?: string;
  colorPalette?: { name: string; hex: string }[];
  typeSystem?: { role: string; font: string; sample: string }[];
  metrics?: { label: string; value: string }[];
}

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export const DESIGNER_DATA = {
  name: 'John Kurian',
  handle: 'JK_',
  roleTitle: 'Fourth-Year Data Science Student',
  tagline: 'Combining technology, creativity, design, and artificial intelligence.',
  location: 'Kerala, India',
  email: 'johnkurian0823@gmail.com',
  phone: '+91 94000 00000',
  github: 'https://github.com/johnkurian261',
  linkedin: 'https://linkedin.com/in/johnkurian261',
  artworks: [] as ArtworkItem[],
  status: 'Open to Learning & Opportunities',
  heroStats: [
    { label: 'Year', value: '4th Year', sub: 'B.Tech Undergrad' },
    { label: 'Domain', value: 'Data Science', sub: 'Tech & Code' },
    { label: 'Focus', value: 'AI & Design', sub: 'Prompt & Visual' },
    { label: 'Projects', value: 'Live Apps', sub: 'Vercel & Git' },
  ],
  education: {
    status: 'Fourth-Year Data Science Student',
    degree: 'B.Tech in Data Science',
    focus: 'Technology • Design • Artificial Intelligence',
  },

  about: {
    intro:
      "I am a fourth-year Data Science student who enjoys combining technology, creativity, design, and artificial intelligence. I enjoy creative thinking and coming up with new and innovative ideas. Whenever I get an idea, I usually build it as a side project, experimenting with new technologies and learning by building.",
    personality: [
      'Enjoys learning and exploring new concepts',
      'Likes experimenting with modern tools and workflows',
      'Enjoys solving problems creatively',
      'Curious about emerging technologies and AI models',
      'Likes turning ideas into real, testable side projects',
    ],
  },

  programming: {
    summary:
      'I am familiar with programming languages and web basics that I use to explore ideas, build prototypes, and experiment with data.',
    languages: ['Python', 'Java', 'HTML', 'CSS', 'C'],
    notes: 'I have worked with these technologies during my coursework and side projects, and I enjoy learning new tools as I build.',
  },

  design: {
    summary:
      'I enjoy design and creative work, focusing on clean layouts, brand assets, and visually appealing interfaces.',
    tools: [
      'Adobe Photoshop',
      'Adobe Illustrator',
      'Adobe Premiere Pro',
      'Canva',
      'Blender',
      'DaVinci Resolve',
      'Framer',
    ],
    highlights: [
      'Designed vector logos in Adobe Illustrator, including the Telei logo.',
      'Edited video projects using Adobe Premiere Pro and DaVinci Resolve.',
      'Built portfolio experiments using Framer and modern web layouts.',
      'Enjoy creating visually appealing posters, graphics, and interactive interfaces.',
    ],
  },

  experience: [
    {
      period: 'College (3rd Year)',
      role: 'Telei Design Head',
      organization: 'College Design Team',
      description:
        'Joined the college design team and became the Telei Design Head in my third year. Designed the official Telei logo and contributed to event visual assets.',
      tags: ['Logo Design', 'Adobe Illustrator', 'Visual Direction'],
    },
    {
      period: 'School Years',
      role: 'Creative Contributor',
      organization: 'School Media & Arts',
      description:
        'Actively participated in video editing and poster making for various school events and creative activities.',
      tags: ['Video Editing', 'Poster Design', 'Creative Media'],
    },
  ],

  ai: {
    summary:
      'Artificial intelligence is one of my biggest interests. I enjoy exploring new AI tools and using them to improve my workflow, creativity, and development process.',
    regularTools: ['ChatGPT', 'Claude', 'Antigravity', 'Odyssey AI'],
    experimentation: [
      'Stable Diffusion',
      'Local AI models',
      'Image generation models',
      'Video generation models',
    ],
    promptEngineering:
      'I enjoy writing prompts for AI models to build websites, animations, images, and creative applications.',
  },

  creativeProjects: [
    {
      id: 'zap-camera',
      title: 'Zap. — Android camera app',
      subtitle: 'Film, digicam and 3D camera looks, developed on the phone',
      category: 'interactive',
      categoryLabel: 'ANDROID APP',
      year: '2026',
      src: '/images/work/zap-stage-6.webp',
      alt: 'A photo developed by Zap. on a Galaxy S21, with its yellow date stamp',
      tagline: 'A native Android camera with 25 film, digicam, disposable, instant and camcorder looks, all developed on the phone.',
      summary:
        'Zap. is a native Android camera app built with Jetpack Compose, CameraX and an OpenGL ES 3.0 live viewfinder, with a CPU still-development pipeline and on-device AI depth for 3D wigglegrams. All processing runs on the phone, and the app has no network permission.',
      tools: ['Kotlin', 'Jetpack Compose', 'CameraX', 'OpenGL ES 3.0', 'On-device depth model'],
      tags: ['Android', 'Camera', 'Image processing'],
    },
    {
      id: 'blink-translator',
      title: 'Blinkly — Morse Code Translator',
      subtitle: 'AI-Powered Hands-Free Communication',
      category: 'interactive',
      categoryLabel: 'AI & ASSISTIVE TECH',
      year: '2025',
      src: '/images/projects/blinkly.png',
      alt: 'Blinkly AI-Powered Hands-Free Morse Code Communication App',
      tagline: 'AI-powered hands-free communication translating eye blinks to Morse code and live text with AI word predictions.',
      summary:
        'Built an AI-assisted hands-free communication web application that detects eye blinks via computer vision, translates intentional eye blinks into Morse code sequences in real time, and decodes them into text accompanied by AI-driven predictive text suggestions.',
      tools: ['Next.js', 'Vercel', 'Computer Vision', 'Morse Code Engine', 'AI Predictions', 'TypeScript'],
      tags: ['Computer Vision', 'Eye Blink Detection', 'Morse Code', 'Next.js', 'Vercel'],
      githubUrl: 'https://github.com/johnkurian261/blink-translator',
      liveUrl: 'https://blink-translator.vercel.app',
      challenge: 'Enabling hands-free communication for individuals with limited mobility by accurately distinguishing deliberate Morse-code eye blinks from natural involuntary blinks.',
      process: 'Implemented real-time facial landmark and eye aspect ratio (EAR) analysis, built a low-latency Morse state engine with custom timing thresholds, and integrated predictive AI word suggestions.',
      outcome: 'Successfully deployed a responsive, zero-install web application on Vercel with high recognition accuracy and instantaneous visual feedback.',
      metrics: [
        { label: 'Deployment', value: 'Vercel Live' },
        { label: 'Input Mode', value: 'Eye Blink AI' },
        { label: 'Engine', value: 'Morse Code' },
      ],
    },
    {
      id: 'lokha-animation',
      title: 'Lokha Inspired AI Animation',
      subtitle: 'Creative AI Video Experiment',
      category: 'ai-creative',
      categoryLabel: 'AI ANIMATION',
      year: '2024',
      src: '/videos/fire.mp4',
      alt: 'Lokha Movie Inspired AI Animation Video',
      tagline: 'An experimental AI animation inspired by the movie Lokha using Stable Diffusion and AI video generation tools.',
      summary:
        'Created an AI animation inspired by the visual atmosphere of the movie Lokha. Experimented with Stable Diffusion workflows, prompt structuring, and video generation tools to explore new creative storytelling methods.',
      tools: ['Stable Diffusion', 'Local AI Models', 'Video Generation Tools'],
      tags: ['Stable Diffusion', 'Animation', 'Prompt Crafting', 'Creative AI'],
      metrics: [
        { label: 'Category', value: 'AI Animation' },
        { label: 'Tooling', value: 'Stable Diffusion' },
      ],
    },
    {
      id: 'telei-branding',
      title: 'Telei Brand Identity & Logo',
      subtitle: 'College Event Design',
      category: 'design',
      categoryLabel: 'LOGO & IDENTITY',
      year: '2024',
      src: '/images/projects/telei-logo.jpg',
      alt: 'Telei Official Metallic Logo and Brand Identity',
      tagline: 'Official metallic logo and visual identity designed as Telei Design Head in Adobe Illustrator.',
      summary:
        'Designed the official Telei logo in Adobe Illustrator during my third year as Telei Design Head. Created clean, cohesive graphics for digital and print assets.',
      tools: ['Adobe Illustrator', 'Adobe Photoshop', 'Canva'],
      tags: ['Logo Design', 'Illustrator', 'Branding', 'Event Media'],
      metrics: [
        { label: 'Role', value: 'Design Head' },
        { label: 'Tool', value: 'Illustrator' },
      ],
    },
    {
      id: 'antigravity-experiments',
      title: 'Interactive Web & AI Experiments',
      subtitle: 'Prompt-Driven Applications',
      category: 'interactive',
      categoryLabel: 'SIDE PROJECTS',
      year: '2025',
      src: '/images/artworks/art-5.jpeg',
      alt: 'Interactive Web Experiments and Creative Code',
      tagline: 'Testing ideas in AI, automation, design, and interactive web layouts using Antigravity.',
      summary:
        'Whenever I get a new idea, I usually start building it using AI tools like Antigravity. I enjoy experimenting with interactive websites, automation, and creative coding to learn by building.',
      tools: ['Antigravity', 'Python', 'HTML/CSS', 'Claude'],
      tags: ['Antigravity', 'Interactive Web', 'Side Projects', 'Experimentation'],
      metrics: [
        { label: 'Approach', value: 'Learn by Building' },
        { label: 'Focus', value: 'Rapid Prototypes' },
      ],
    },
    {
      id: 'framer-portfolio-specimens',
      title: 'Framer Layout Studies',
      subtitle: 'Creative Web Design',
      category: 'design',
      categoryLabel: 'WEB DESIGN',
      year: '2024',
      src: '/images/artworks/art-1.jpeg',
      alt: 'Framer Web Layout Experiments',
      tagline: 'Exploring visually appealing typography and layouts in Framer.',
      summary:
        'Built portfolio concepts and interactive layout experiments using Framer, exploring visual balance, responsive structures, and typography.',
      tools: ['Framer', 'Illustrator', 'CSS'],
      tags: ['Framer', 'UI Design', 'Typography', 'Visual Balance'],
      metrics: [
        { label: 'Platform', value: 'Framer' },
        { label: 'Focus', value: 'Visual Layout' },
      ],
    },
    {
      id: 'ksrtc-sree-suraksha-logo',
      title: 'KSRTC Sree Suraksha Logo Design',
      subtitle: 'Official Bus Safety Brand Identity',
      category: 'design',
      categoryLabel: 'LOGO & BRANDING',
      year: '2024',
      src: '/images/work/ksrtc-seal.webp',
      alt: 'Official Emblem & Logo for KSRTC Sree Suraksha Bus Initiative',
      tagline: 'Official circular seal and logo designed for Kerala State Road Transport Corporation’s (KSRTC) Sree Suraksha women safety bus initiative.',
      summary:
        'Designed the official emblem and visual identity for Kerala State Road Transport Corporation (KSRTC) Sree Suraksha bus project. The logo integrates the silhouette of a woman along a winding road, the iconic KSRTC bus profile, coastal mountain topography, and national tricolor elements in a clean circular seal built in Adobe Illustrator.',
      tools: ['Adobe Illustrator', 'Logo Design', 'Vector Illustration', 'Brand Identity'],
      tags: ['KSRTC', 'Logo Design', 'Illustrator', 'Sree Suraksha', 'Branding'],
      challenge: 'Creating a distinctive, culturally resonant seal for KSRTC that seamlessly merges public transport iconography with empowering women-safety symbolism.',
      process: 'Conceptualized emblem geometry, drafted vector curves for the bus profile and female profile silhouettes, styled circular typography for Kerala State Road Transport Corporation, and optimized color balance for physical bus decals and digital media.',
      outcome: 'Delivered a high-resolution, vector-scalable emblem ready for bus body print wraps, official documentation, and public safety campaigns.',
      metrics: [
        { label: 'Client', value: 'KSRTC' },
        { label: 'Initiative', value: 'Sree Suraksha' },
        { label: 'Tool', value: 'Illustrator' },
      ],
    },
    {
      id: 'water-dispenser-design',
      title: 'Leak-Proof Gravity Water Dispenser',
      subtitle: 'CAD Modeling & Mechanical Design',
      category: 'design',
      categoryLabel: 'MECHANICAL CAD',
      year: '2024',
      src: '/images/projects/water-dispenser.png',
      alt: 'Leak-proof gravity water dispenser CAD model with internal sealing valve',
      tagline: 'Leak-proof gravity water dispenser featuring an automatic internal sealing valve for standard 20-liter water cans.',
      summary:
        'Designed a leak-proof gravity water dispenser featuring an automatic internal sealing valve for standard 20-liter water cans. The mechanism prevents water spillage during bottle inversion and installation while maintaining compatibility with existing dispenser systems. Developed complete CAD models, assembly designs, sectional analyses, and manufacturing-ready engineering drawings using Autodesk Fusion 360.',
      tools: ['Autodesk Fusion 360', 'CAD Modeling', 'Assembly Design', 'Sectional Analysis', 'Engineering Drawings'],
      tags: ['Fusion 360', 'CAD Modeling', '20L Water Can', 'Sealing Valve'],
      challenge: 'Preventing water spillage during bottle inversion and installation of standard 20-liter water cans while maintaining full compatibility with existing commercial water dispenser systems.',
      process: 'Engineered an automatic internal sealing valve mechanism, created complete 3D CAD assemblies, conducted sectional fluid flow and fit analyses, and produced manufacturing-ready engineering drawings in Autodesk Fusion 360.',
      outcome: 'Successfully developed a validated leak-proof CAD assembly with full sectional analysis and engineering drawings ready for production and physical testing.',
      metrics: [
        { label: 'Software', value: 'Fusion 360' },
        { label: 'Capacity', value: '20L Water Can' },
        { label: 'Mechanism', value: 'Auto-Valve' },
      ],
    },
  ] as DesignerProject[],

  sideProjects: {
    summary:
      'Whenever I get a new idea, I usually start building it using AI tools like Antigravity. I enjoy experimenting with AI, design, automation, interactive websites, and creative coding. Not every project is a complete success, but each one helps me learn new tools and techniques.',
    domains: [
      'Artificial Intelligence Experiments',
      'Design & Visual Concepts',
      'Interactive Web Experiences',
      'Automation & Workflow Tools',
      'Creative Coding',
    ],
  },

  hobbies: ['Cooking', 'Designing'],
  projects: [] as DesignerProject[],
};

DESIGNER_DATA.projects = DESIGNER_DATA.creativeProjects;

export default DESIGNER_DATA;
