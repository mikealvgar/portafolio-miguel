import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

interface SectionProps {
  id: string;
  title: string;
  icon: LucideIcon;
  accent: 'green' | 'violet' | 'yellow' | 'coral';
  children: ReactNode;
}

export default function Section({ id, title, icon: Icon, accent, children }: SectionProps) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={`section accent-${accent}`}>
      <div className="section-header">
        <Icon size={28} aria-hidden="true" />
        <h2 id={`${id}-title`} className="heading-lg">{title}</h2>
      </div>
      {children}
    </section>
  );
}
