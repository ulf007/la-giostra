import { Link } from '@tanstack/react-router';
import { useState } from 'react';

type HeaderProps = {
  lastUpdatedAt?: string;
};

export function Header({ lastUpdatedAt }: HeaderProps) {
  const [swingCount, setSwingCount] = useState(0);

  return (
    <header className="site-header">
      <Link to="/" className="brand" aria-label="La Giostra" onClick={() => setSwingCount((count) => count + 1)}>
        <img
          key={swingCount}
          className={swingCount > 0 ? 'brand-logo brand-logo--swing' : 'brand-logo'}
          src="/assets/la-giostra-logo.svg"
          alt=""
        />
      </Link>
      <div className="header-meta">
        <p>Tracking Serie A's familiar faces from dugout to dugout.</p>
        {lastUpdatedAt ? (
          <p className="updated">Updated {formatDate(lastUpdatedAt)}</p>
        ) : null}
      </div>
    </header>
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
}
