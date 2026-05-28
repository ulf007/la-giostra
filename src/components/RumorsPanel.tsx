import { Crest } from './Crest';
import type { Club, Manager, Rumor } from '../data/types';

type RumorsPanelProps = {
  rumors: Rumor[];
  managers: Manager[];
  clubs: Club[];
};

export function RumorsPanel({ rumors, managers, clubs }: RumorsPanelProps) {
  const sorted = [...rumors].sort((a, b) => b.addedAt.localeCompare(a.addedAt));
  return (
    <aside className="rumors-panel" aria-labelledby="rumors-title">
      <div className="section-heading compact">
        <p className="eyebrow">Rumors</p>
        <h2 id="rumors-title">Curated movement watch</h2>
      </div>
      <div className="rumor-list">
        {sorted.map((rumor) => {
          const manager = managers.find((item) => item.id === rumor.managerId)!;
          const club = clubs.find((item) => item.id === rumor.toClubId)!;
          return (
            <article key={rumor.id} className="rumor-item">
              <div className="rumor-line">
                <Crest club={club} size="sm" />
                <div>
                  <h3>{manager.name} to {club.name}</h3>
                  <p>{rumor.note}</p>
                </div>
                <span className={`rumor-status rumor-status--${rumor.status}`}>{rumor.status}</span>
              </div>
              <footer>{formatDate(rumor.addedAt)} · {rumor.source}</footer>
            </article>
          );
        })}
      </div>
    </aside>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(value));
}
