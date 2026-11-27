/**
 * Page content. Written to stay honest: UGAC describes direction and intent,
 * never launched products, customers, partners, awards or statistics.
 */

export type IconName =
  | "Sparkles"
  | "Bot"
  | "Cpu"
  | "Workflow"
  | "Zap"
  | "Compass"
  | "Eye"
  | "ShieldCheck"
  | "Globe"
  | "Layers"
  | "FlaskConical"
  | "Network"
  | "Brain"
  | "Telescope"
  | "Scale";

export interface Feature {
  id: string;
  icon: IconName;
  title: string;
  summary: string;
  detail: string;
  points: string[];
}

export const solutions: Feature[] = [
  {
    id: "ai-tools",
    icon: "Sparkles",
    title: "AI Tools",
    summary: "Focused tools that put modern AI to work on everyday tasks.",
    detail:
      "We are exploring a family of practical AI tools: clear in purpose, quick to learn and designed around real workflows rather than novelty.",
    points: ["Task-focused interfaces", "Human-in-the-loop by default", "Built for clarity over complexity"],
  },
  {
    id: "agentic-ai",
    icon: "Bot",
    title: "Agentic AI",
    summary: "Systems that plan, decide and act toward goals, with guardrails.",
    detail:
      "Agentic systems move beyond answering questions to completing multi-step work. Our direction centres on reliable, observable agents that people can supervise and trust.",
    points: ["Goal-driven, multi-step execution", "Transparent actions and oversight", "Safety and control designed in from the start"],
  },
  {
    id: "smart-software",
    icon: "Cpu",
    title: "Smart Software",
    summary: "Software that adapts, learns context and reduces friction.",
    detail:
      "We want software that feels intelligent in the details: anticipating needs, simplifying decisions and getting better with use, without becoming opaque.",
    points: ["Context-aware experiences", "Thoughtful, explainable behaviour", "Quality engineering at the core"],
  },
  {
    id: "business-automation",
    icon: "Workflow",
    title: "Business Automation",
    summary: "Intelligent automation for repeatable, time-consuming processes.",
    detail:
      "Many organisations lose time to manual, repetitive work. We are studying how AI-driven automation can streamline operations while keeping people in control of what matters.",
    points: ["Workflow automation", "Integration-friendly design", "Measurable, sensible rollout"],
  },
  {
    id: "ai-productivity",
    icon: "Zap",
    title: "AI-powered Productivity",
    summary: "Assistants that help individuals and teams do their best work.",
    detail:
      "Productivity is about attention. Our vision is AI that handles the routine so people can focus on judgement, creativity and decisions.",
    points: ["Personal and team assistance", "Less busywork, more focus", "Respect for privacy and ownership"],
  },
];

export const principles: Feature[] = [
  {
    id: "intelligence",
    icon: "Brain",
    title: "Intelligence with purpose",
    summary: "",
    detail: "Technology should solve real problems. We start from the need, then choose the intelligence.",
    points: [],
  },
  {
    id: "trust",
    icon: "ShieldCheck",
    title: "Trust by design",
    summary: "",
    detail: "Security, privacy and transparency are product requirements, not afterthoughts.",
    points: [],
  },
  {
    id: "craft",
    icon: "Layers",
    title: "Craft over noise",
    summary: "",
    detail: "We value clarity, quality and restraint. Fewer things, built properly.",
    points: [],
  },
  {
    id: "honesty",
    icon: "Scale",
    title: "Honest ambition",
    summary: "",
    detail: "We aim high and say plainly where we are. We only claim what we have actually built.",
    points: [],
  },
];

export const innovationAreas: Feature[] = [
  {
    id: "intelligent-systems",
    icon: "Network",
    title: "Intelligent systems",
    summary: "",
    detail:
      "Architectures where models, tools and data work together, with the orchestration, memory and evaluation needed to make them dependable.",
    points: [],
  },
  {
    id: "agent-reliability",
    icon: "Compass",
    title: "Reliable agents",
    summary: "",
    detail:
      "Making autonomous behaviour predictable: planning, verification, recovery from mistakes and clear human oversight.",
    points: [],
  },
  {
    id: "human-ai",
    icon: "Eye",
    title: "Human–AI collaboration",
    summary: "",
    detail:
      "Interfaces and interaction patterns that make capable systems easy to guide, inspect and correct.",
    points: [],
  },
  {
    id: "applied-research",
    icon: "FlaskConical",
    title: "Applied research",
    summary: "",
    detail:
      "Turning fast-moving research into grounded, usable capabilities through experimentation and careful evaluation.",
    points: [],
  },
];

export const emergingCapabilities = [
  "Multi-step reasoning and planning",
  "Tool use and system integration",
  "Multimodal understanding",
  "Long-context and memory-aware assistants",
  "Evaluation, safety and alignment practices",
  "Efficient, cost-aware model deployment",
];

export const roadmapPhases = [
  {
    phase: "Explore",
    text: "Study where intelligent systems create genuine value and where they do not.",
  },
  {
    phase: "Build",
    text: "Prototype carefully, test honestly and refine with real feedback.",
  },
  {
    phase: "Release",
    text: "Share products only when they meet our quality and trust bar.",
  },
  {
    phase: "Scale",
    text: "Grow responsibly toward a global footprint in intelligent technology.",
  },
];
