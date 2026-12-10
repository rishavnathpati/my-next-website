const paragraphs = [
  'At Convai I work on the Unity SDK that gives game characters a spoken conversation on desktop, mobile, Quest, and the browser. That covers real-time voice over WebRTC, how characters look and move while they talk, and the editor tools for both.',
  "I run VR experiments on Quest 3 to test how people move, look, and talk to virtual characters. Lately I've been working on reactive body language, gaze cues, and proximity cues.",
  'When a project needs supporting code, I write small Python services, CLIs, and Android helpers, and I document them so designers and engineers can use them on their own.',
];

export const about = {
  headline:
    "I'm a software engineer. I work mostly in Unity and C# on real-time interaction, embodied characters, and interactive media.",
  // The home page leads with this one; the About page shows all three.
  intro: paragraphs[0],
  paragraphs,
};
