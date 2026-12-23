import {
  Code2,
  Globe,
  Smartphone,
  Building2,
  Layers,
  Radio,
  MessageSquareCode,
  Send,
  ServerCog,
  GitBranch,
  Cable,
  PhoneCall,
  BrainCircuit,
  Sparkles,
  CloudCog,
  ShoppingBag,
  Palette,
  PenTool,
  TrendingUp,
  Blocks,
  Users,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Globe,
  Smartphone,
  Building2,
  Layers,
  Radio,
  MessageSquareCode,
  Send,
  ServerCog,
  GitBranch,
  Cable,
  PhoneCall,
  BrainCircuit,
  Sparkles,
  CloudCog,
  ShoppingBag,
  Palette,
  PenTool,
  TrendingUp,
  Blocks,
  Users,
};

export function ServiceIcon({
  name,
  className = "w-5 h-5",
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name] ?? Code2;
  return <Icon className={className} aria-hidden="true" />;
}
