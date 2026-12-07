import {
  Briefcase,
  Building2,
  Dumbbell,
  HardHat,
  House,
  KeyRound,
  PartyPopper,
  School,
  Truck,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/lib/services";

const icons = {
  briefcase: Briefcase,
  building: Building2,
  dumbbell: Dumbbell,
  hardhat: HardHat,
  home: House,
  key: KeyRound,
  party: PartyPopper,
  school: School,
  truck: Truck,
} satisfies Record<IconName, React.ComponentType<LucideProps>>;

export function ServiceIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon aria-hidden {...props} />;
}
