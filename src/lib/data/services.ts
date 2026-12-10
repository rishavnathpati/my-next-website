// Freelance offering, shown on the /hire page and summarized on the home page.

export const services: { title: string; description: string }[] = [
  {
    title: 'Unity architecture',
    description: 'Reusable state machines, editor tooling, debugging aids, and memory and frame-time optimization.',
  },
  {
    title: 'AI and voice pipelines',
    description: 'LLM integration, reactive NPC behavior, and real-time speech-to-action systems inside Unity.',
  },
  {
    title: 'Networking',
    description: 'gRPC streaming between a Unity client and backend services.',
  },
  {
    title: 'XR',
    description: '6DOF interaction and XR flows for Meta Quest.',
  },
  {
    title: 'SDKs and tooling',
    description: 'Abstraction layers and developer-facing API design.',
  },
];

export const steps: { title: string; description: string }[] = [
  { title: 'Scope', description: 'We agree on what the system has to do and on its performance targets.' },
  { title: 'Plan', description: 'I send a technical plan with a timeline.' },
  { title: 'Vertical slice', description: 'I build a thin slice first to prove the core logic before I build the rest.' },
  {
    title: 'Delivery',
    description:
      'You get regular builds to review. At the end you get the source and documentation, and I support the launch.',
  },
];

export const faqs: { question: string; answer: string }[] = [
  {
    question: 'Can you work in an existing codebase?',
    answer: 'Yes. I refactor legacy systems and add new ones alongside them.',
  },
  {
    question: 'Do you integrate AI and voice?',
    answer: 'Yes: LLM integration, state-driven NPCs, and two-way text and speech in Unity.',
  },
  {
    question: 'Do you do performance work?',
    answer: 'Yes: CPU and GPU profiling, draw-call reduction, GC allocation audits, and frame-time stabilization.',
  },
  {
    question: 'Is documentation included?',
    answer: 'Yes: architecture notes, commented source, and an integration guide.',
  },
];
