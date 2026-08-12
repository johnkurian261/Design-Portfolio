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

  hobbies: ['Cooking', 'Designing'],

  contact: {
    email: 'johnkurian0823@gmail.com',
    github: 'https://github.com/johnkurian261',
  },
};

export default JOHN_KURIAN_DATA;
