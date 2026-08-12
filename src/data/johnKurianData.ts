export interface EducationItem {
  school: string;
  degree: string;
  year: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  points: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export const JOHN_KURIAN_DATA = {
  name: 'John Kurian',
  handle: 'JK_',
  headline: 'John Kurian — Fourth-Year Data Science Student',
  bio: 'Fourth-year Data Science student who enjoys combining technology, creativity, design, and artificial intelligence.',
  aboutDetailed:
    'I am a fourth-year Data Science student who enjoys creative thinking and coming up with new and innovative ideas. Whenever I get an idea, I usually build it as a side project. I enjoy experimenting with new technologies, exploring AI tools, and learning by building projects.',
  status: 'Open to Learning & Opportunities',
  focus: 'Data Science • Design • AI Experimentation',

  education: {
    school: 'Data Science Undergraduate',
    degree: 'B.Tech in Data Science (4th Year)',
    year: 'Present',
  } as EducationItem,

  experiences: [
    {
      role: 'Telei Design Head',
      org: 'College Design Team (3rd Year)',
      points: [
        'Joined the college design team and became the Telei Design Head in my third year.',
        'Designed the official Telei logo in Adobe Illustrator.',
      ],
    },
    {
      role: 'Creative Contributor',
      org: 'School Activities',
      points: [
        'Actively participated in video editing and poster making during school.',
      ],
    },
  ] as ExperienceItem[],

  programming: [
    'Python',
    'Java',
    'HTML',
    'CSS',
    'C',
  ],

  designTools: [
    'Adobe Photoshop',
    'Adobe Illustrator',
    'Adobe Premiere Pro',
    'Canva',
    'Blender',
    'DaVinci Resolve',
    'Framer',
  ],

  aiTools: [
    'ChatGPT',
    'Claude',
    'Antigravity',
    'Odyssey AI',
    'Stable Diffusion',
    'Local AI Models',
    'Image Generation Models',
    'Video Generation Models',
  ],

  projects: [
    {
      id: 'blink-translator',
      name: 'Blinkly — Morse Code Translator',
      desc: 'AI-assisted hands-free communication app translating eye blinks and facial cues into Morse code sequences and live text with AI word predictions.',
      tags: ['Next.js', 'Vercel', 'Computer Vision', 'Morse Code', 'AI Prediction'],
      link: 'https://github.com/johnkurian261/blink-translator',
      liveLink: 'https://blink-translator.vercel.app',
      wide: true,
    },
    {
      id: 'telei-branding',
      name: 'Telei Logo & Visual Identity',
      desc: 'Official visual identity and vector heraldry mark designed in Adobe Illustrator as Telei Design Head.',
      tags: ['Adobe Illustrator', 'Logo Design', 'Branding'],
      wide: false,
    },
    {
      id: 'lokha-animation',
      name: 'Lokha Inspired AI Animation',
      desc: 'Creative storytelling video experiment utilizing Stable Diffusion workflows and generative AI video tools.',
      tags: ['Stable Diffusion', 'AI Video', 'Prompt Engineering'],
      wide: false,
    },
  ],

  skillGroups: [
    {
      category: 'Programming',
      skills: ['Python', 'Java', 'HTML', 'CSS', 'C'],
    },
    {
      category: 'Design & Media',
      skills: ['Illustrator', 'Photoshop', 'Premiere Pro', 'DaVinci Resolve', 'Framer', 'Blender', 'Canva'],
    },
    {
      category: 'AI & Models',
      skills: ['ChatGPT', 'Claude', 'Antigravity', 'Odyssey AI', 'Stable Diffusion'],
    },
    {
      category: 'Soft Skills',
      skills: ['Creative Problem Solving', 'Rapid Prototyping', 'Visual Direction', 'Continuous Learning'],
    },
    {
      category: 'Languages',
      skills: ['English (Fluent)', 'Malayalam (Native)'],
    },
  ],

  softSkills: [
    'Creative Problem Solving',
    'Rapid Prototyping',
    'Visual Direction',
    'Team Collaboration',
    'Continuous Learning',
  ],

  languagesSpoken: [
    { language: 'English', proficiency: 'Fluent' },
    { language: 'Malayalam', proficiency: 'Native' },
  ],

  hobbies: ['Cooking', 'Designing'],

  contact: {
    email: 'johnkurian0823@gmail.com',
    phone: '+91 94000 00000',
    github: 'https://github.com/johnkurian261',
    linkedin: 'https://linkedin.com/in/johnkurian261',
  },
};

export const MORSE_CODE_MAP: Record<string, string> = {
  A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.',
  G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..',
  M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.',
  S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-',
  Y: '-.--', Z: '--..',
  '0': '-----', '1': '.----', '2': '..---', '3': '...--',
  '4': '....-', '5': '.....', '6': '-....', '7': '--...',
  '8': '---..', '9': '----.',
  '.': '.-.-.-', ',': '--..--', '?': '..--..', '/': '-..-.',
  '-': '-....-', ' ': '/',
};

export const REVERSE_MORSE_MAP: Record<string, string> = Object.entries(MORSE_CODE_MAP).reduce(
  (acc, [letter, morse]) => {
    acc[morse] = letter;
    return acc;
  },
  {} as Record<string, string>
);

export function textToMorse(text: string): string {
  if (!text) return '';
  return text
    .toUpperCase()
    .split('')
    .map((char) => MORSE_CODE_MAP[char] || char)
    .join(' ');
}

export function morseToText(morse: string): string {
  if (!morse) return '';
  return morse
    .split(' ')
    .map((code) => REVERSE_MORSE_MAP[code] || code)
    .join('');
}

export default JOHN_KURIAN_DATA;
