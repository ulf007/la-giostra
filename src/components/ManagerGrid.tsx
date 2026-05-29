import { Check, Circle, HelpCircle, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Crest } from './Crest';
import { StatusPill } from './StatusPill';
import type { Club, Manager, Rumor, Stint } from '../data/types';

type ManagerGridProps = {
  managers: Manager[];
  clubs: Club[];
  stints: Stint[];
  rumors: Rumor[];
};

type MatrixCellState = 'current' | 'past' | 'rumored' | 'empty';

type MatrixCellData = {
  state: MatrixCellState;
  latest: Stint | undefined;
  ariaLabel: string;
};

export function ManagerGrid({ managers, clubs, stints, rumors }: ManagerGridProps) {
  const [selected, setSelected] = useState<Stint | null>(null);
  const detailRailRef = useRef<HTMLElement | null>(null);
  const stintsByManagerClub = useMemo(() => {
    const map = new Map<string, Stint[]>();
    for (const stint of stints) {
      const key = `${stint.managerId}:${stint.clubId}`;
      map.set(key, [...(map.get(key) ?? []), stint]);
    }
    for (const [key, value] of map) {
      map.set(key, value.sort((a, b) => stintSortDate(a).getTime() - stintSortDate(b).getTime()));
    }
    return map;
  }, [stints]);
  const activeRumors = useMemo(() => {
    const set = new Set<string>();
    for (const rumor of rumors) {
      if (rumor.status === 'active') set.add(`${rumor.managerId}:${rumor.toClubId}`);
    }
    return set;
  }, [rumors]);

  useEffect(() => {
    if (!selected) return undefined;

    function closeOnOutsidePointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (detailRailRef.current?.contains(target)) return;
      setSelected(null);
    }

    document.addEventListener('pointerdown', closeOnOutsidePointerDown, true);
    return () => document.removeEventListener('pointerdown', closeOnOutsidePointerDown, true);
  }, [selected]);

  function getCellData(manager: Manager, club: Club): MatrixCellData {
    const cellStints = stintsByManagerClub.get(`${manager.id}:${club.id}`) ?? [];
    const current = cellStints.find((stint) => stint.endDate === null);
    const latest = current ?? cellStints.at(-1);
    const rumored = activeRumors.has(`${manager.id}:${club.id}`);
    const state = current ? 'current' : cellStints.length ? 'past' : rumored ? 'rumored' : 'empty';

    return {
      state,
      latest,
      ariaLabel: getCellAriaLabel(manager, club, state),
    };
  }

  return (
    <section className="matrix-section" aria-labelledby="matrix-title">
      <div className="matrix-heading">
        <h1 id="matrix-title" className="sr-only">Manager club matrix</h1>
        <div className="matrix-legend" aria-label="Grid legend">
          <span><i className="legend-box legend-box--past" /> Previously was</span>
          <span><i className="legend-box legend-box--current" /> Currently is</span>
          <span><i className="legend-box legend-box--rumored" /> Rumored</span>
        </div>
      </div>

      <div className="matrix-wrap">
        <div className="matrix-scroll" role="region" aria-label="Manager club matrix" tabIndex={0}>
          <table className="matrix">
            <thead>
              <tr>
                <th scope="col" className="manager-col">Manager</th>
                {clubs.map((club) => (
                  <th key={club.id} scope="col">
                    <Crest club={club} size="lg" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {managers.map((manager) => (
                <tr key={manager.id}>
                  <th scope="row" className="manager-col">
                    <div className="manager-label">
                      <ManagerPortrait manager={manager} />
                      <div>
                        <span className="manager-name">{shortName(manager.name)}</span>
                        <StatusPill manager={manager} compact />
                      </div>
                    </div>
                  </th>
                  {clubs.map((club) => {
                    const { state, latest, ariaLabel } = getCellData(manager, club);
                    const isSelected = Boolean(latest && selected?.id === latest.id);
                    return (
                      <td key={club.id}>
                        <button
                          className={`matrix-cell matrix-cell--${state}${isSelected ? ' matrix-cell--selected' : ''}`}
                          disabled={!latest}
                          onClick={() => latest && setSelected(latest)}
                          aria-label={ariaLabel}
                        >
                          {state === 'empty' ? <Circle size={10} /> : state === 'rumored' ? <HelpCircle size={36} strokeWidth={2.5} /> : <Check size={44} strokeWidth={3} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mobile-matrix" role="region" aria-label="Mobile manager club matrix">
          {managers.map((manager) => (
            <article key={manager.id} className="mobile-matrix-card">
              <div className="mobile-matrix-manager">
                <ManagerPortrait manager={manager} />
                <div>
                  <h2>{manager.name}</h2>
                  <StatusPill manager={manager} compact />
                </div>
              </div>
              <div className="mobile-matrix-clubs">
                {clubs.map((club) => {
                  const { state, latest, ariaLabel } = getCellData(manager, club);
                  const isSelected = Boolean(latest && selected?.id === latest.id);
                  return (
                    <button
                      key={club.id}
                      className={`mobile-matrix-row mobile-matrix-row--${state}${isSelected ? ' mobile-matrix-row--selected' : ''}`}
                      disabled={!latest}
                      onClick={() => latest && setSelected(latest)}
                      aria-label={ariaLabel}
                    >
                      <Crest club={club} size="sm" />
                      <span className="mobile-matrix-club">{club.name}</span>
                      <span className="mobile-matrix-state">
                        {state === 'empty' ? <Circle size={10} /> : state === 'rumored' ? <HelpCircle size={18} strokeWidth={2.5} /> : <Check size={18} strokeWidth={3} />}
                        {stateLabel(state)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
      {selected ? (
        <aside ref={detailRailRef} className="stint-detail-rail" role="dialog" aria-label="Stint detail">
          <button className="popover-close" type="button" onClick={() => setSelected(null)} aria-label="Close stint detail">
            <X size={18} />
          </button>
          <StintDetail stint={selected} managers={managers} clubs={clubs} />
        </aside>
      ) : null}
    </section>
  );
}

function StintDetail({ stint, managers, clubs }: { stint: Stint; managers: Manager[]; clubs: Club[] }) {
  const manager = managers.find((item) => item.id === stint.managerId)!;
  const club = clubs.find((item) => item.id === stint.clubId)!;
  const trophyText = stint.trophies.length ? stint.trophies.map((trophy) => `${trophy.count}x ${trophy.name}`).join(', ') : 'No major trophies listed';
  return (
    <div className="stint-detail">
      <div className="stint-detail-header">
        <Crest club={club} />
        <div>
          <p className="eyebrow">{stint.endDate ? 'Previous stint' : 'Current stint'}</p>
          <h2>{manager.name}</h2>
          <p>{club.name}</p>
        </div>
      </div>
      <div className="detail-title"><span>{dateRange(stint.startDate, stint.endDate)}</span></div>
      <dl className="stat-grid">
        <div><dt>Matches</dt><dd>{stint.matches}</dd></div>
        <div><dt>Record</dt><dd>{stint.wins}-{stint.draws}-{stint.losses}</dd></div>
        <div><dt>PPG</dt><dd>{stint.ppg.toFixed(2)}</dd></div>
      </dl>
      <section className="detail-section">
        <h3>Outcome</h3>
        <p className="detail-copy">{stint.departureReason}</p>
      </section>
      <section className="detail-section">
        <h3>Honours</h3>
        <p className="trophy-line">{trophyText}</p>
      </section>
    </div>
  );
}

function ManagerPortrait({ manager }: { manager: Manager }) {
  return (
    <span className="manager-avatar" aria-hidden="true">
      <img src={manager.portrait} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
      <span>{manager.name.split(' ').map((part) => part[0]).join('').slice(0, 2)}</span>
    </span>
  );
}

function shortName(name: string) {
  return name.split(' ').at(-1) ?? name;
}

function getCellAriaLabel(manager: Manager, club: Club, state: MatrixCellState) {
  const action = state === 'empty'
    ? 'has no stint at'
    : state === 'current'
      ? 'currently manages'
      : state === 'rumored'
        ? 'is rumored at'
        : 'previously managed';

  return `${manager.name} ${action} ${club.name}`;
}

function stateLabel(state: MatrixCellState) {
  if (state === 'current') return 'Current';
  if (state === 'past') return 'Past';
  if (state === 'rumored') return 'Rumored';
  return 'None';
}

export function dateRange(start: string, end: string | null) {
  return `${formatShortDate(start)} - ${end ? formatShortDate(end) : 'Present'}`;
}

function formatShortDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(value));
}

function stintSortDate(stint: Stint) {
  return new Date(stint.endDate ?? stint.startDate);
}
