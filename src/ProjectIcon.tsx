import {
  Activity,
  ClipboardList,
  GraduationCap,
  HeartPulse,
  Layers3,
  PhoneCall,
  Trophy,
  Truck,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  graduation: GraduationCap,
  truck: Truck,
  trophy: Trophy,
  clipboard: ClipboardList,
  activity: Activity,
  care: PhoneCall,
  medical: HeartPulse,
};

export function ProjectIcon({ name, size = 21 }: { name: string; size?: number }) {
  const Icon = icons[name] ?? Layers3;
  return <Icon size={size} />;
}