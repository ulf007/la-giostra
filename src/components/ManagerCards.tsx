import { ChevronRight } from 'lucide-react';
import { Crest } from './Crest';
import { dateRange } from './ManagerGrid';
import { StatusPill } from './StatusPill';
import type { Club, Manager, Stint } from '../data/types';

type ManagerCardsProps = {
  managers: Manager[];
  clubs: Club[];
  stints: Stint[];
};

export function ManagerCards({ managers, clubs, stints }: ManagerCardsProps) {
  return (
    <section className="cards-section" aria-labelledby="cards-title">
      <div className="section-heading compact">
        <p className="eyebrow">Manager cards</p>
        <h2 id="cards-title">Manager history dossiers</h2>
      </div>
      <div className="manager-cards">
        {managers.map((manager) => (
          <article key={manager.id} className="manager-card">
            <div className="card-top">
              <ManagerPortrait manager={manager} />
              <div className="manager-card-heading">
                <p className="eyebrow">{manager.nationality}</p>
                <h3>{manager.name}</h3>
                <StatusPill manager={manager} compact />
              </div>
            </div>
            <details className="manager-history">
              <summary>
                <span className="summary-label"><ChevronRight size={18} aria-hidden="true" /> History</span>
                <span>{managerStints(manager.id, stints).length} stints</span>
              </summary>
              <div className="history-list">
                {managerStints(manager.id, stints).map((stint) => {
                  const club = clubs.find((item) => item.id === stint.clubId);
                  return (
                    <div key={stint.id} className="history-item">
                      <HistoryMark club={club} label={club?.name ?? stint.externalClubName ?? stint.clubId} />
                      <div>
                        <strong>{club?.name ?? stint.externalClubName ?? stint.clubId}</strong>
                        <span>{dateRange(stint.startDate, stint.endDate)} · {stint.ppg.toFixed(2)} PPG</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}

function ManagerPortrait({ manager }: { manager: Manager }) {
  return (
    <span className="manager-portrait" aria-hidden="true">
      <img src={manager.portrait} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
      <span>{manager.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
    </span>
  );
}

function HistoryMark({ club, label }: { club: Club | undefined; label: string }) {
  if (club) return <Crest club={club} size="sm" />;

  return (
    <span className="history-mark" aria-hidden="true">
      {label.split(' ').map((part) => part[0]).join('').slice(0, 2)}
    </span>
  );
}

function managerStints(managerId: string, stints: Stint[]) {
  return stints
    .filter((stint) => stint.managerId === managerId)
    .sort((a, b) => latestDate(b).getTime() - latestDate(a).getTime());
}

function latestDate(stint: Stint) {
  return new Date(stint.endDate ?? stint.startDate);
}
