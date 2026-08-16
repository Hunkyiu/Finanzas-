import {
  Bank,
  CarSimple,
  ChartPieSlice,
  CheckCircle,
  Confetti,
  CreditCard,
  Eye,
  EyeSlash,
  ForkKnife,
  Heartbeat,
  HouseLine,
  ListBullets,
  MonitorPlay,
  PencilSimpleLine,
  Plus,
  Pulse,
  SquaresFour,
  Tag,
  WifiHigh,
  House,
  CaretRight,
  ArrowDownLeft,
  ArrowRight,
  type IconProps,
} from '@phosphor-icons/react';
import type { IconName } from '../data/types';

const MAP: Record<IconName, React.ComponentType<IconProps>> = {
  'fork-knife': ForkKnife,
  'house-line': HouseLine,
  confetti: Confetti,
  'car-simple': CarSimple,
  'monitor-play': MonitorPlay,
  heartbeat: Heartbeat,
  'arrow-down-left': ArrowDownLeft,
  'credit-card': CreditCard,
  bank: Bank,
  'pencil-simple-line': PencilSimpleLine,
  'squares-four': SquaresFour,
  pulse: Pulse,
};

export function CategoryIcon({ name, ...props }: { name: IconName } & IconProps) {
  const Cmp = MAP[name];
  return <Cmp {...props} />;
}

export {
  House,
  ListBullets,
  Tag,
  CreditCard,
  ChartPieSlice,
  Plus,
  Eye,
  EyeSlash,
  CaretRight,
  WifiHigh,
  CheckCircle,
  Bank,
  ArrowDownLeft,
  ArrowRight,
};
