export interface EducationItem {
  school: string;
  degree: string;
  year: string;
  cgpa: string;
  cgpaPercentage: number;
}

export interface ExperienceItem {
  role: string;
  org: string;
  points: string[];
}

export interface ProjectData {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  link?: string;
  wide?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface LanguageSpoken {
  language: string;
  proficiency: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
}

export const JOHN_KURIAN_DATA = {
  name: 'John Kurian',
  handle: 'JK_',
  headline: 'John Kurian — CS Undergraduate / ML & IoT',
  bio: 'Third-year Computer Science undergraduate at Mar Athanasius College of Engineering, building machine learning models, embedded systems, and full-stack tools — with a habit of finishing side projects nobody assigned.',
  aboutDetailed: "I'm a third-year Computer Science undergraduate with a pull toward anything that turns raw signal into insight — whether that's sensor data off an ESP32, spatial patterns in a crime dataset, or plain text collapsed into dots and dashes. I've built machine learning models, full-stack applications, and embedded systems, and I like projects that force me to work across that whole stack rather than stay in one layer.",
  status: 'Open to internships',
  focus: 'ML · Data Science · IoT',
  cohort: 'B.Tech CSE, 2023–2027',
  cgpa: '7.2 / 10',
  
  education: {
    school: 'Mar Athanasius College of Engineering',
    degree: 'B.Tech, Computer Science & Engineering',
    year: '2023 — 2027',
    cgpa: '7.2 CGPA',
    cgpaPercentage: 72,
  } as EducationItem,

  experiences: [
    {
      role: 'Machine Learning Intern',
      org: 'Jyesta Corporation',
      points: [
        'Worked on data preprocessing, feature engineering, and machine learning model development and evaluation.',
        'Assisted in improving model performance using Python-based ML workflows.',
      ],
    },
    {
      role: 'Design Head',
      org: 'Telei — TAKSHAK \'25',
      points: [
        'Led branding and UI/UX design for the flagship automobile showcase.',
        'Coordinated with media, logistics, and technical teams to bring the event to life.',
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'hostel-management',
      name: 'Hostel Management System',
      desc: 'A full-stack platform handling room allocation, fee tracking, complaints, and visitor management for a hostel — built end to end from schema to UI.',
      tags: ['React', 'Flask / Django', 'MySQL', 'HTML/CSS'],
    },
    {
      id: 'crime-cluster',
      name: 'Crime Cluster Analysis System',
      desc: 'Applied K-Means clustering to surface spatial and temporal crime hotspots from raw incident data, then visualized the clusters for pattern review.',
      tags: ['Pandas', 'NumPy', 'Plotly', 'K-Means'],
    },
    {
      id: 'esp32-plant-health',
      name: 'ESP32 Plant Health Monitoring System',
      desc: "An IoT rig that reads live plant vitals and flags dehydration, stress, and pest-attack indicators before they're visible to the eye. Presented at IEEE .hack 2025.",
      tags: ['ESP32', 'IoT', 'Sensors', "IEEE .hack '25"],
    },
    {
      id: 'blink-translator',
      name: 'Blink Translator — Python Morse Code Translator',
      desc: 'Encodes plain text into Morse and decodes it back, using dictionary-based lookups and string manipulation, wrapped in a fast command-line interface. The line under my name up top runs on the same logic — try it below.',
      tags: ['Python', 'CLI', 'Dictionaries'],
      link: 'https://github.com/johnkurian261/blink-translator',
      wide: true,
    },
  ] as ProjectData[],

  skillGroups: [
    {
      category: 'Languages',
      skills: ['Python', 'Java', 'C', 'SQL', 'HTML', 'CSS'],
    },
    {
      category: 'Libraries',
      skills: ['Pandas', 'NumPy', 'Scikit-learn', 'Plotly'],
    },
    {
      category: 'Database',
      skills: ['MySQL'],
    },
    {
      category: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code'],
    },
    {
      category: 'Domains',
      skills: ['Machine Learning', 'AI', 'Data Science', 'Data Analytics', 'IoT'],
    },
  ] as SkillCategory[],

  softSkills: ['Leadership', 'Teamwork', 'Problem Solving', 'Creativity', 'Adaptability', 'Continuous Learning'],

  languagesSpoken: [
    { language: 'English', proficiency: 'Professional' },
    { language: 'Malayalam', proficiency: 'Native' },
    { language: 'Hindi', proficiency: 'Basic' },
    { language: 'Tamil', proficiency: 'Basic' },
  ] as LanguageSpoken[],

  contact: {
    email: 'johnkurian0823@gmail.com',
    phone: '+91 94974 57871',
    github: 'https://github.com/johnkurian261',
    linkedin: 'https://linkedin.com/in/john-kurian-4475903a0',
  } as ContactInfo,
};

// ---- Morse dictionary ----
export const MORSE_DICT: Record<string, string> = {
  A:'.-', B:'-...', C:'-.-.', D:'-..', E:'.', F:'..-.', G:'--.', H:'....',
  I:'..', J:'.---', K:'-.-', L:'.-..', M:'--', N:'-.', O:'---', P:'.--.',
  Q:'--.-', R:'.-.', S:'...', T:'-', U:'..-', V:'...-', W:'.--', X:'-..-',
  Y:'-.--', Z:'--..', '0':'-----','1':'.----','2':'..---','3':'...--',
  '4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.',
  ' ':'/'
};

export const MORSE_REV_DICT: Record<string, string> = Object.fromEntries(
  Object.entries(MORSE_DICT).map(([k, v]) => [v, k])
);

export function textToMorse(str: string): string {
  return str
    .toUpperCase()
    .split('')
    .map(ch => MORSE_DICT[ch] !== undefined ? MORSE_DICT[ch] : '')
    .filter(Boolean)
    .join(' ');
}

export function morseToText(str: string): string {
  return str
    .trim()
    .split(/\s+/)
    .map(code => MORSE_REV_DICT[code] !== undefined ? MORSE_REV_DICT[code] : '')
    .join('');
}
