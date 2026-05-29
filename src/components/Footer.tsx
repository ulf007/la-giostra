type FooterProps = {
  themeMode: 'system' | 'light' | 'dark';
  onThemeToggle: () => void;
};

export function Footer({ themeMode, onThemeToggle }: FooterProps) {
  return (
    <footer className="site-footer">
      <p>Built in Berlin - for fans of Calcio</p>
      <button className="theme-toggle" type="button" onClick={onThemeToggle} aria-label={`Theme: ${themeMode}. Switch theme`}>
        {themeMode}
      </button>
    </footer>
  );
}
