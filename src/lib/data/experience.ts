export interface ExperienceItem {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  skills?: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  description: string;
}

export const professionalSummary = `Unity developer focused on conversational NPCs, speech integration, and VR interaction systems. I build production-ready tooling and real-time pipelines that move from prototype to shipped experiences.`;

export const professionalExperience: ExperienceItem[] = [
  {
    title: "Interactive Media Developer",
    company: "Convai",
    location: "San Jose, California",
    period: "July 2022 - Present",
    description: [
      "Built and maintained the Unity client stack for conversational AI, including streaming speech, fallback TTS, and guardrails",
      "Designed prompt and memory workflows to keep character behavior consistent across sessions",
      "Integrated gRPC services and instrumentation for latency, errors, and reliability in real-time scenarios",
      "Built editor tooling and debugging UIs so designers and QA can iterate without engineering support",
      "Optimized runtime performance and profiling for Quest-class hardware",
      "Reviewed code and mentored junior developers on Unity patterns and system design"
    ],
    skills: ["Unity", "C#", "Conversational AI", "gRPC", "System Design", "Game Optimization", "AR/VR"]
  },
  {
    title: "Freelance Software Engineer, Game Developer",
    company: "Self-employed",
    location: "Vellore, Tamil Nadu",
    period: "November 2021 - April 2022",
    description: [
      "Shipped mobile games for iOS and Android from prototype to release",
      "Implemented rendering and performance improvements for stable frame rates on mobile",
      "Built custom Unity tools and plugins to speed up content iteration"
    ],
    skills: ["Unity", "C#", "Game Development", "Mobile Development", "Performance Optimization"]
  },
  {
    title: "Game Developer",
    company: "IDZ Digital Private Limited",
    location: "Mumbai, Maharashtra",
    period: "May 2021 - November 2021",
    description: [
      "Built gameplay mechanics and UI systems for multiple prototypes under tight timelines",
      "Optimized asset workflows and loading times for mobile builds",
      "Collaborated with artists and designers to integrate visuals and VFX"
    ],
    skills: ["Unity", "C#", "Game Design", "Prototyping", "UI/UX", "VFX"]
  }
];

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Applications",
    institution: "Vellore Institute of Technology",
    location: "Vellore, Tamil Nadu, India",
    period: "2022 - 2024",
    description: "Focused on advanced computing principles with emphasis on AI and computer vision. Published research on hand gesture recognition."
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "Ramakrishna Mission Residential College",
    location: "Kolkata, West Bengal, India",
    period: "2018 - 2021",
    description: "Focused on theoretical computer science, mathematics, and machine learning. Published research on brain tumor segmentation."
  },
  {
    degree: "School Level Courses",
    institution: "Julien Day School",
    location: "Kalyani, West Bengal, India",
    period: "Upto 2018",
    description: "School Captain (2017-2018). Advanced coursework in computer science, mathematics, and physics. Built the school's first student management system."
  }
];
