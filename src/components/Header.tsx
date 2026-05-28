import { Link } from '@tanstack/react-router';

type HeaderProps = {
  lastUpdatedAt?: string;
};

export function Header({ lastUpdatedAt }: HeaderProps) {
  return (
    <header className="site-header">
      <div>
        <p className="masthead-kicker">Serie A managerial carousel</p>
        <Link to="/" className="brand">
          <span>La Giostra</span>
        </Link>
      </div>
      <div className="header-meta">
        <p>Seven clubs. Seven familiar touchlines.</p>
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
