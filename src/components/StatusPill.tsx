import type { Manager } from '../data/types';

type StatusPillProps = {
  manager: Manager;
  compact?: boolean;
};

export function StatusPill({ manager, compact = false }: StatusPillProps) {
  if (manager.current_status === 'unemployed') {
    return <span className={className('free', compact)}>Unemployed</span>;
  }

  if (manager.current_status === 'external_club') {
    return <span className={className('external', compact)}>At {manager.current_external_club}</span>;
  }

  return null;
}

function className(tone: 'free' | 'external', compact: boolean) {
  return `status-pill status-pill--${tone}${compact ? ' status-pill--compact' : ''}`;
}
