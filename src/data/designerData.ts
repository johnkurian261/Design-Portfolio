export interface ArtworkItem {
  id: string;
  title: string;
  category: 'digital-art' | 'posters' | 'sketches' | 'generative';
  categoryLabel: string;
  year: string;
  description: string;
  technique: string;
  colorPrimary: string;
  colorSecondary: string;
  aspect: 'square' | 'portrait' | 'landscape';
}

export interface DesignerProject {
  id: string;
  title: string;
  subtitle: string;
  category: 'ui-ux' | 'branding' | 'iot' | 'creative-code';
  categoryLabel: string;
  year: string;
  tagline: string;
  summary: string;
  challenge: string;
  process: string;
  outcome: string;
  tags: string[];
  colorPalette: { name: string; hex: string }[];
  typeSystem: { role: string; font: string; sample: string }[];
  metrics: { label: string; value: string }[];
  githubUrl?: string;
  demoUrl?: string;
  featured?: boolean;
}

export interface DesignSkillGroup {
  category: string;
  iconName: string;
  skills: { name: string; level: number; tag: string }[];
}

export interface AwardItem {
  title: string;
  org: string;
  year: string;
  desc: string;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  organization: string;
  avatarInitials: string;
}

export const DESIGNER_DATA = {
  name: 'John Kurian',
  handle: 'JK_',
  roleTitle: 'Lead Visual Designer & Creative Technologist',
  tagline: 'Crafting systemic UI/UX, bold visual identities, and interactive embedded tools.',
  location: 'Kerala, India',
  email: 'johnkurian0823@gmail.com',
  phone: '+91 94974 57871',
  github: 'https://github.com/johnkurian261',
  linkedin: 'https://linkedin.com/in/john-kurian-4475903a0',
  status: 'Available for Internships & Projects',
  cohort: 'B.Tech CSE, 2023–2027',
  cgpa: '7.2 / 10',
  institution: 'Mar Athanasius College of Engineering',

  heroStats: [
    { label: 'Core Disciplines', value: '4+', sub: 'UI/UX, Brand, IoT, ML' },
    { label: 'Design Projects', value: '12+', sub: 'Systems & Engineering' },
    { label: 'Event Leadership', value: 'Takshak \'25', sub: 'Design Head' },
    { label: 'Tech Stack', value: 'Full Stack', sub: 'Figma to React & C' },
  ],

  about: {
    intro: "I bridge the gap between visual design precision and software engineering architecture. As a third-year Computer Science student and experienced Design Head, I focus on turning complex datasets, hardware signals, and brand identities into intuitive, memorable digital experiences.",
    philosophy: "Design isn't just aesthetic layout—it's logic, signal hierarchy, and emotional clarity. Whether designing UI tokens in Figma or coding real-time telemetry dashboards for ESP32 sensors, every pixel and line of code serves a purpose.",
    education: {
      institution: 'Mar Athanasius College of Engineering (MACE)',
      degree: 'B.Tech in Computer Science & Engineering',
      year: '2023 — 2027',
      cgpa: '7.2 CGPA',
      score: 72,
    },
    experience: [
      {
        role: 'Design Head',
        organization: 'Telei — TAKSHAK \'25',
        period: '2024 — 2025',
        description: 'Led visual direction, brand identity, and digital UI design for the flagship automobile showcase. Coordinated media pipelines across marketing, logistics, and technical teams.',
        achievements: [
          'Created unified brand identity system across digital and print collateral.',
          'Designed high-converting event landing pages and social design assets.',
        ],
      },
      {
        role: 'Machine Learning Intern',
        organization: 'Jyesta Corporation',
        period: '2024',
        description: 'Engineered data preprocessing pipelines, feature selection workflows, and ML model evaluation frameworks.',
        achievements: [
          'Optimized dataset preparation for high accuracy model training.',
          'Built visual evaluation plots using Python & Plotly data libraries.',
        ],
      },
    ],
  },

  artworks: [
    {
      id: 'art-1',
      title: 'പൊലി (POLI) — Kerala Ritual Folk Art',
      category: 'digital-art',
      categoryLabel: 'DIGITAL FOLK ART',
      year: '2025',
      description: 'A striking visual celebration of traditional Theyyam ritual folk art of North Kerala. Features emerald botanical textures, crimson face paint motifs, and custom Malayalam typographic branding.',
      technique: 'Vector Painting & Malayalam Calligraphy',
      colorPrimary: '#EF4444',
      colorSecondary: '#10B981',
      aspect: 'portrait',
    },
    {
      id: 'art-2',
      title: 'Cubist Lineage — Geometric Monochrome',
      category: 'sketches',
      categoryLabel: 'LINE ART & SKETCH',
      year: '2025',
      description: 'Analytical Cubism study exploring facial structure through strict geometric lines, pencil shading textures, and selective crimson accent highlights.',
      technique: 'Geometric Line Study & Texture Shading',
      colorPrimary: '#38BDF8',
      colorSecondary: '#F59E0B',
      aspect: 'square',
    },
    {
      id: 'art-3',
      title: 'Kinematic Marvel — Expressionist Ink',
      category: 'digital-art',
      categoryLabel: 'CHARACTER EXPRESSION',
      year: '2024',
      description: 'Visceral character illustration featuring intense green pigment splash textures, detailed line shading, and dynamic physical balance.',
      technique: 'Digital Watercolor & Gesture Art',
      colorPrimary: '#10B981',
      colorSecondary: '#8B5CF6',
      aspect: 'landscape',
    },
    {
      id: 'art-4',
      title: 'TOLD! — Brutalist Event Emblem',
      category: 'posters',
      categoryLabel: 'BRUTALIST TYPOGRAPHY',
      year: '2025',
      description: 'High-concept festival promotional artwork featuring bronze metallic claw emblems, copper typography, and dark atmospheric lighting.',
      technique: '3D Vector Emblem & Copper Specimen',
      colorPrimary: '#F59E0B',
      colorSecondary: '#EF4444',
      aspect: 'portrait',
    },
    {
      id: 'art-5',
      title: 'Hydro-Flow Contours — Topographic GIS Map',
      category: 'generative',
      categoryLabel: 'GENERATIVE DATA MAP',
      year: '2024',
      description: 'Topographic GIS contour visualization translating elevation data into sleek vector curves and parametric flow lines.',
      technique: 'Parametric GIS Contour Scripting',
      colorPrimary: '#06B6D4',
      colorSecondary: '#3B82F6',
      aspect: 'landscape',
    },
    {
      id: 'art-6',
      title: 'Vessel Monogram — Logo Mark Study',
      category: 'sketches',
      categoryLabel: 'BRAND MONOGRAM STUDY',
      year: '2024',
      description: 'Minimalist logo mark study exploring ceremonial shapes and geometric negative space for brand identity applications.',
      technique: 'Grid Monogram & Negative Space',
      colorPrimary: '#C084FC',
      colorSecondary: '#EC4899',
      aspect: 'square',
    },
  ] as ArtworkItem[],

  projects: [
    {
      id: 'takshak-telei',
      title: 'TAKSHAK \'25 — Telei Auto Showcase',
      subtitle: 'Brand Identity, Motion Graphic System & UI/UX',
      category: 'branding',
      categoryLabel: 'BRANDING & UI/UX',
      year: '2025',
      tagline: 'Brutalist kinetic visual identity for South India\'s premier automobile showcase.',
      summary: 'Complete brand ecosystem for Telei TAKSHAK \'25. Includes custom typographic emblem design, high-contrast promotional collateral, motion poster templates, and responsive event portal.',
      challenge: 'The flagship event required a high-energy aesthetic that resonated with automotive enthusiasts while maintaining seamless readability across printed banners, social media, and web UI.',
      process: 'Developed a grid-based brutalist visual design system with high-octane amber accents, custom vector icon sets, and responsive flex grid web layouts.',
      outcome: 'Successfully launched across all event marketing channels, driving high engagement and attendance.',
      tags: ['Branding', 'Event UI/UX', 'Typography', 'Visual Identity', 'Takshak 2025'],
      colorPalette: [
        { name: 'Obsidian Black', hex: '#0A0A0E' },
        { name: 'Kinetic Amber', hex: '#E8B33D' },
        { name: 'Signal Crimson', hex: '#EF4444' },
        { name: 'Muted Zinc', hex: '#27272A' },
      ],
      typeSystem: [
        { role: 'Header Display', font: 'Plus Jakarta Sans Bold', sample: 'TELEI TAKSHAK 2025' },
        { role: 'Data Spec', font: 'IBM Plex Mono', sample: '01 // AUTOMOBILE SHOWCASE' },
      ],
      metrics: [
        { label: 'Event Reach', value: '5,000+' },
        { label: 'Brand Assets', value: '45+' },
        { label: 'Satisfaction', value: '100%' },
      ],
      featured: true,
    },
    {
      id: 'esp32-plant-health',
      title: 'PlantPulse — ESP32 IoT Health Monitor',
      subtitle: 'Hardware Sensor Rig & Real-Time Telemetry Interface',
      category: 'iot',
      categoryLabel: 'HARDWARE & IOT',
      year: '2025',
      tagline: 'Hardware sensor rig and real-time plant vitals telemetry dashboard.',
      summary: 'Presented at IEEE .hack 2025. Combines ESP32 sensor hardware with a custom real-time telemetry dashboard that alerts plant dehydration, light stress, and soil health before visible symptoms occur.',
      challenge: 'Raw IoT telemetry numbers are hard to parse for non-technical users. The goal was to transform multi-channel analog sensor inputs into clean visual status indicators.',
      process: 'Calibrated moisture, light, and ambient temperature sensors on an ESP32 micro-controller, feeding continuous telemetry data into a sleek dark-mode glassmorphic interface.',
      outcome: 'Awarded presentation honors at IEEE .hack 2025 conference.',
      tags: ['ESP32', 'IoT Telemetry', 'UI/UX Dashboard', 'Sensors', 'IEEE .hack 2025'],
      colorPalette: [
        { name: 'Bio Emerald', hex: '#10B981' },
        { name: 'Teal Pulse', hex: '#14B8A6' },
        { name: 'Deep Space', hex: '#0F172A' },
        { name: 'Alert Sun', hex: '#F59E0B' },
      ],
      typeSystem: [
        { role: 'Telemetry Value', font: 'Space Grotesk Bold', sample: '94.2% MOISTURE' },
        { role: 'System Label', font: 'IBM Plex Mono', sample: 'SENSOR_ID: ESP32_ZONE_A' },
      ],
      metrics: [
        { label: 'Telemetry Rate', value: '100ms' },
        { label: 'Sensor Channels', value: '4 Pins' },
        { label: 'Accuracy', value: '98.5%' },
      ],
      featured: true,
    },
    {
      id: 'crime-cluster-system',
      title: 'Spatial Crime Hotspot Visualizer',
      subtitle: 'K-Means Analytics & Interactive Data Mapping',
      category: 'creative-code',
      categoryLabel: 'DATA VISUALIZATION & ML',
      year: '2024',
      tagline: 'Surfacing spatio-temporal crime patterns with machine learning & data visualization.',
      summary: 'An intelligent data analytics dashboard that applies K-Means clustering algorithm to raw incident datasets, generating interactive spatial heatmap projections and pattern summaries.',
      challenge: 'Multi-dimensional crime data is tabular and dense. Converting complex spatial coordinates into actionable clusters required careful visual abstraction.',
      process: 'Built Python data preprocessing scripts using Pandas and NumPy, integrated Scikit-Learn K-Means algorithms, and rendered dynamic heatmaps using Plotly.',
      outcome: 'Provides clear visual hotspot distribution for spatial analysis and pattern reporting.',
      tags: ['Machine Learning', 'K-Means', 'Python', 'Plotly', 'Data Analytics'],
      colorPalette: [
        { name: 'Hotspot Coral', hex: '#F43F5E' },
        { name: 'Cluster Violet', hex: '#8B5CF6' },
        { name: 'Midnight Canvas', hex: '#0B0F19' },
        { name: 'Grid Border', hex: '#1E293B' },
      ],
      typeSystem: [
        { role: 'Cluster Header', font: 'Plus Jakarta Sans', sample: 'K-MEANS CLUSTER ALPHA' },
        { role: 'Coordinate Spec', font: 'IBM Plex Mono', sample: 'LAT: 10.024 / LON: 76.308' },
      ],
      metrics: [
        { label: 'Dataset Rows', value: '10,000+' },
        { label: 'Cluster Groups', value: '5 Zones' },
        { label: 'Processing Speed', value: '< 200ms' },
      ],
      featured: true,
    },
    {
      id: 'hostel-management-system',
      title: 'Hostel Management Platform',
      subtitle: 'End-to-End Full Stack App & UI System',
      category: 'ui-ux',
      categoryLabel: 'FULL STACK UI/UX',
      year: '2024',
      tagline: 'Comprehensive administrative dashboard for room allocation and visitor logging.',
      summary: 'Full-stack web platform designed to streamline hostel room allocation, fee tracking, maintenance complaint logging, and guest management through an intuitive interface.',
      challenge: 'Legacy hostel administration workflows relied on manual paper logs causing delays and data loss.',
      process: 'Designed intuitive user flows in Figma, created relational MySQL schemas, and implemented responsive React & Flask/Django interfaces.',
      outcome: 'Significantly improved administrative logging efficiency and student complaint resolution.',
      tags: ['React', 'Flask / Django', 'MySQL', 'Full Stack UI', 'Database Design'],
      colorPalette: [
        { name: 'Electric Cyan', hex: '#06B6D4' },
        { name: 'Cobalt Slate', hex: '#1E293B' },
        { name: 'Emerald Ok', hex: '#10B981' },
        { name: 'Pure White', hex: '#FFFFFF' },
      ],
      typeSystem: [
        { role: 'App Title', font: 'Space Grotesk', sample: 'HOSTEL CORE DASHBOARD' },
        { role: 'Status Spec', font: 'IBM Plex Mono', sample: 'ROOM_STATUS: ALLOCATED' },
      ],
      metrics: [
        { label: 'Modules', value: '6 Apps' },
        { label: 'Database Tables', value: '12 Relational' },
        { label: 'User Types', value: 'Admin / Student' },
      ],
      featured: false,
    },
    {
      id: 'blink-translator',
      title: 'Blink Translator — Python Morse CLI & Live Web Widget',
      subtitle: 'Encoder/Decoder Engine & Interactive Cyber Terminal',
      category: 'creative-code',
      categoryLabel: 'CREATIVE ENGINEERING',
      year: '2024',
      tagline: 'High-speed Python CLI and interactive web widget translating text to Morse code.',
      summary: 'Dual-purpose project featuring a Python command-line utility for encoding and decoding Morse signals, coupled with a real-time web widget for live browser interactive translation.',
      challenge: 'Creating a bi-directional lookup engine that correctly handles spaces, symbols, and invalid signal tokens without lag.',
      process: 'Utilized hash map dictionary structures in Python and TypeScript, optimizing time complexity to O(N) linear lookups.',
      outcome: 'Published on GitHub and integrated directly into the live portfolio interactive playground.',
      githubUrl: 'https://github.com/johnkurian261/blink-translator',
      tags: ['Python', 'CLI Engine', 'TypeScript', 'Morse Code', 'Algorithms'],
      colorPalette: [
        { name: 'Terminal Green', hex: '#6FCF97' },
        { name: 'Amber Signal', hex: '#E8B33D' },
        { name: 'Dark Shell', hex: '#10120F' },
        { name: 'Subtle Slate', hex: '#2A2E24' },
      ],
      typeSystem: [
        { role: 'Terminal Output', font: 'IBM Plex Mono', sample: '... --- ... [SOS]' },
        { role: 'Command', font: 'IBM Plex Mono', sample: '$ blink --encode "HELLO"' },
      ],
      metrics: [
        { label: 'Lookup Time', value: '< 1ms' },
        { label: 'Dictionary', value: '37 Tokens' },
        { label: 'Modes', value: 'Encode / Decode' },
      ],
      featured: true,
    },
  ] as DesignerProject[],

  skills: [
    {
      category: 'Visual & UI/UX Design',
      iconName: 'Layout',
      skills: [
        { name: 'Figma & UI Systems', level: 92, tag: 'Primary' },
        { name: 'Wireframing & Prototyping', level: 90, tag: 'UX' },
        { name: 'Design Tokens & Grids', level: 95, tag: 'Architecture' },
        { name: 'Typography & Layout', level: 88, tag: 'Visual' },
      ],
    },
    {
      category: 'Branding & Graphic Art',
      iconName: 'Palette',
      skills: [
        { name: 'Event Brand Systems', level: 94, tag: 'Leadership' },
        { name: 'Vector Iconography', level: 88, tag: 'Graphic' },
        { name: 'Poster & Motion Graphic Art', level: 85, tag: 'Creative' },
        { name: 'Photoshop & Image Pipelines', level: 86, tag: 'Editing' },
      ],
    },
    {
      category: 'Frontend & Creative Engineering',
      iconName: 'Code',
      skills: [
        { name: 'React & Next.js', level: 88, tag: 'Frontend' },
        { name: 'Tailwind CSS & Vanilla CSS', level: 92, tag: 'Styling' },
        { name: 'Python & Data Scripting', level: 90, tag: 'Core' },
        { name: 'HTML5 & Responsive Layouts', level: 95, tag: 'Web' },
      ],
    },
    {
      category: 'Machine Learning & Hardware',
      iconName: 'Cpu',
      skills: [
        { name: 'Pandas & NumPy Data Tools', level: 85, tag: 'Data' },
        { name: 'Scikit-learn & Clustering', level: 82, tag: 'ML' },
        { name: 'ESP32 & Sensor Hardware', level: 84, tag: 'IoT' },
        { name: 'MySQL & Relational DBs', level: 80, tag: 'Data' },
      ],
    },
  ] as DesignSkillGroup[],

  awards: [
    {
      title: 'IEEE .hack 2025 Showcase Presenter',
      org: 'IEEE Student Branch',
      year: '2025',
      desc: 'Selected to present PlantPulse ESP32 Plant Health Monitoring System IoT project.',
    },
    {
      title: 'Design Head Appointment',
      org: 'Telei TAKSHAK \'25',
      year: '2024 — 2025',
      desc: 'Appointed to lead visual identity, branding, and media design for flagship techfest event.',
    },
  ] as AwardItem[],

  testimonials: [
    {
      quote: "John's ability to blend raw technical engineering with clean, striking visual design made our TAKSHAK '25 automotive showcase look modern and memorable.",
      name: "Media Coordinator",
      role: "Logistics Lead",
      organization: "TAKSHAK '25 Executive Committee",
      avatarInitials: "MC",
    },
    {
      quote: "John brings a disciplined, structured approach to data preprocessing and dashboard visualization. He understands both the code and the presentation layer.",
      name: "Jyesta Corp Team",
      role: "Engineering Mentor",
      organization: "Jyesta Corporation",
      avatarInitials: "JC",
    },
  ] as TestimonialItem[],
};
