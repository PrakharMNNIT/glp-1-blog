import { LucideIcon } from 'lucide-react';

export interface SectionProps {
  id?: string;
  className?: string;
}

export interface Myth {
  myth: string;
  truth: string;
}

export interface SideEffect {
  title: string;
  description: string;
  isSerious?: boolean;
}
