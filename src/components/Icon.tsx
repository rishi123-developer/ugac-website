import {
  Bot, Brain, Compass, Cpu, Eye, FlaskConical, Globe, Layers, Network,
  Scale, ShieldCheck, Sparkles, Telescope, Workflow, Zap, type LucideProps,
} from "lucide-react";
import type { IconName } from "@/config/content";

const icons: Record<IconName, React.ComponentType<LucideProps>> = {
  Bot, Brain, Compass, Cpu, Eye, FlaskConical, Globe, Layers, Network,
  Scale, ShieldCheck, Sparkles, Telescope, Workflow, Zap,
};

export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const Cmp = icons[name];
  return <Cmp aria-hidden="true" strokeWidth={1.5} {...props} />;
}
