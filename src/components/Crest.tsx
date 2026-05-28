import type { Club } from '../data/types';

type CrestProps = {
  club: Club;
  size?: 'sm' | 'md' | 'lg';
};

export function Crest({ club, size = 'md' }: CrestProps) {
  return (
    <span className={`club-crest club-crest--${size}`} title={club.name}>
      <img src={club.crest} alt={`${club.name} crest`} />
    </span>
  );
}
