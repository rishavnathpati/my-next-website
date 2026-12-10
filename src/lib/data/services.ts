// Freelance offering, carried over from the retired standalone landing page.
// Not rendered yet: the /hire page is built as part of the redesign.

export interface Service {
  title: string;
  description: string;
  bestFor: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface EngagementTier {
  name: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export const services: Service[] = [
  {
    title: 'Unity architecture',
    description: 'Reusable state machines, editor tooling, debugging aids and memory and frame-time optimisation.',
    bestFor: 'Teams whose project has outgrown its original structure.'
  },
  {
    title: 'AI and voice pipelines',
    description: 'LLM integration, reactive NPC behaviour and real-time speech-to-action systems inside Unity.',
    bestFor: 'Studios building conversational or agent-driven characters.'
  },
  {
    title: 'Networking',
    description: 'Server-authoritative logic, client prediction, gRPC streams and low-latency sync.',
    bestFor: 'Projects that depend on multiplayer.'
  },
  {
    title: 'XR',
    description: '6DOF interaction, hand-tracking interfaces and XR flows that work across headsets.',
    bestFor: 'Enterprise and entertainment VR prototypes.'
  },
  {
    title: 'SDKs and tooling',
    description: 'Native plugin wrappers, clean abstraction layers and developer-facing API design.',
    bestFor: 'Toolmakers shipping into the Unity ecosystem.'
  }
];

export const processSteps: ProcessStep[] = [
  {
    title: 'Brief',
    description: 'Agree on what the system must do, its inputs and outputs, and the performance targets.'
  },
  {
    title: 'Scope',
    description: 'A technical plan with a component breakdown and a timeline estimate.'
  },
  {
    title: 'Prototype',
    description: 'A vertical slice that proves the core logic and removes the biggest unknowns early.'
  },
  {
    title: 'Build',
    description: 'Regular deliveries with code review at each step.'
  },
  {
    title: 'Handoff',
    description: 'Final source, documentation and post-launch support.'
  }
];

// TODO: add starting prices and the real Fiverr/Upwork gig links before publishing.
export const engagementTiers: EngagementTier[] = [
  {
    name: 'Fix or integration',
    description: 'A targeted bug fix, an API bridge or one isolated piece of logic.'
  },
  {
    name: 'Single feature',
    description: 'One mid-sized feature built end to end, such as an inventory or a state machine.'
  },
  {
    name: 'Full system',
    description: 'A larger system that spans networking, XR or an LLM agent pipeline.'
  }
];

export const faqs: Faq[] = [
  {
    question: 'Can you work in an existing codebase?',
    answer: 'Yes. I refactor and decouple legacy systems and add new ones without destabilising what already works.'
  },
  {
    question: 'Do you integrate AI and voice?',
    answer: 'It is my main focus: LLM integration, state-driven NPCs and two-way text and speech processing in Unity.'
  },
  {
    question: 'Do you do performance work?',
    answer: 'Yes: CPU and GPU profiling, draw-call reduction, GC allocation audits and frame-time stabilisation.'
  },
  {
    question: 'Do you build multiplayer?',
    answer: 'Yes: Unity Netcode, client prediction, server-authoritative logic and gRPC.'
  },
  {
    question: 'Is documentation included?',
    answer: 'Always: architecture notes, commented source and an integration guide.'
  }
];
