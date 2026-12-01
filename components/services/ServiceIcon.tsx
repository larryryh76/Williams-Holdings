import {
  BrainCircuit,
  Code2,
  Compass,
  GraduationCap,
  Headset,
  Megaphone,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { ServiceMotif } from "@/lib/services";

const icons: Record<ServiceMotif, LucideIcon> = {
  circuit: Code2,
  learning: GraduationCap,
  compass: Compass,
  talent: UsersRound,
  intelligence: BrainCircuit,
  presence: Megaphone,
  growth: TrendingUp,
  connection: Headset,
};

type ServiceIconProps = {
  motif: ServiceMotif;
  className?: string;
  strokeWidth?: number;
};

export function ServiceIcon({ motif, className, strokeWidth = 1.5 }: ServiceIconProps) {
  const Icon = icons[motif];
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
}
