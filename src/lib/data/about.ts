export interface AboutData {
  summary: string;
  paragraphs: string[];
  competencies: Competency[];
}

export interface Competency {
  text: string;
}

export const aboutData: AboutData = {
  summary: "I build AI-driven NPCs, speech systems, and VR character interaction in Unity for real-time products.",
  paragraphs: [
    "I build Unity systems for conversational NPCs and VR interaction. That includes speech pipelines, behavior systems, and performance work that holds up in production, not just demos.",
    "At Convai, I move systems from research prototypes to production Unity integrations. I handle streaming speech, prompt and memory tuning for consistent character behavior, build debugging tools for designers, and keep latency within Quest budgets.",
    "I run VR and Quest 3 experiments to test how people move, look, and talk to virtual characters. Recent work includes reactive body language, gaze and proximity cues, and network-friendly interaction systems that stay responsive on standalone headsets.",
    "When a project needs glue code, I build lightweight Python services, CLIs, and Android helpers that keep the main experience focused. I also document and package tools so designers and engineers can use them without hand-holding."
  ],
  competencies: [
    {
      text: "Real-time interaction in Unity: speech, AI NPCs, VR, and networking"
    },
    {
      text: "Rapid prototyping while keeping long-term maintainability"
    },
    {
      text: "Performance-minded development for mobile and VR platforms"
    },
    {
      text: "Tooling and editor UX for developers and content creators"
    },
    {
      text: "Glue code: small Python backends, CLIs, and integrations when needed"
    }
  ]
};
