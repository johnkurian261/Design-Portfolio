import { AboutInfo } from '@/types/portfolio';

export const aboutData: AboutInfo = {
  name: "Alex Vance",
  roleTitle: "Lead Designer & Creative Developer",
  tagline: "Designer • Developer • AI Enthusiast",
  bio: "I am a multidisciplinary visual designer and frontend engineer obsessed with crafting award-winning digital experiences, brand identities, and AI visual art. Combining high design aesthetics with modern technical architecture, I bridge the gap between creative visual artistry and precise interaction code.",
  philosophy: "Design is not just how things look; it is how form, physics, and emotion harmoniously interact. I believe in minimalism with bold accents, dynamic typography, dynamic micro-interactions, and AI-assisted workflows that redefine what is possible in digital media.",
  education: [
    {
      degree: "B.Des in Visual Communication & Digital Media",
      institution: "Institute of Fine Arts & Design",
      year: "2021 - 2025",
      description: "Focused on branding systems, typography hierarchy, generative art, and modern UI/UX design frameworks."
    },
    {
      degree: "Specialization in Human-Computer Interaction (HCI)",
      institution: "Stanford Online / Interactive Design Lab",
      year: "2024",
      description: "Advanced research on accessibility standards, motion physics, and user cognitive load in interactive dashboards."
    }
  ],
  tools: [
    "Figma", "Adobe Photoshop", "Adobe Illustrator", "Blender 3D", "Midjourney",
    "Stable Diffusion", "VS Code", "Next.js", "Tailwind CSS", "Framer Motion", "ChatGPT"
  ],
  stats: [
    { label: "Projects Delivered", value: "48+", subtext: "Across Branding & Web" },
    { label: "Design Awards", value: "12", subtext: "Awwwards & FWA Honors" },
    { label: "Years Experience", value: "5+", subtext: "Freelance & Agency" },
    { label: "Client Satisfaction", value: "99%", subtext: "Global Collaborations" }
  ]
};
