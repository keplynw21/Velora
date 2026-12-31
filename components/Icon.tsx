import './Icon.css';

const paths: Record<string, string> = {
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  wallet: 'M20 8V6a2 2 0 0 0-2-2H6a3 3 0 0 0 0 6h15v10H6a3 3 0 0 1-3-3V7m18 6h-5a2 2 0 0 0 0 4h5m-4-2h.01',
  chart: 'M3 3v18h18M7 15l5-5 4 3 5-7m-5 0h5v5',
  book: 'M12 6c-3-3-6-3-10-2v15c4-1 7-1 10 2 3-3 6-3 10-2V4c-4-1-7-1-10 2v15',
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m12-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  spark: 'M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Zm7 0v4m-2-2h4',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  chevron: 'm9 18 6-6-6-6',
  down: 'm6 9 6 6 6-6',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8m-11 11a2 2 0 0 0 4 0',
  bellOff: 'M18 8a6 6 0 0 0-10.8-3.6M6 8c0 7-3 8-3 8h14m1-8a6 6 0 0 0-1-3.3M10 21a2 2 0 0 0 4 0M3 3l18 18',  plus: 'M12 5v14M5 12h14',
  bank: 'M3 9h18L12 3 3 9Zm2 12h14M6 12v6m6-6v6m6-6v6',
  up: 'M7 17 17 7M8 7h9v9',
  out: 'M7 7l10 10M8 17h9V8',
  target: 'M22 12A10 10 0 1 1 12 2m7 10a7 7 0 1 1-7-7m3 7a3 3 0 1 1-3-3m0 3 8-8m-4 0h4v4',
  cup: 'M3 8h14v5a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zm14 1h2a2 2 0 0 1 0 4h-2M3 21h17M7 2v3m5-3v3',
  close: 'm6 6 12 12M18 6 6 18',
  'plus-circle':'M12 8v8m-4-4h8M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  'file-spreadsheet':'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8M12 13v8',
  scan:
    'M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2M3 17v2a2 2 0 0 0 2 2h2m10 0h2a2 2 0 0 0 2-2v-2M7 12h10',
  'trash-2':
    'M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7',
  pencil:
    'M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z',
  upload: 'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
  check: 'm5 12 4 4L19 6',
  menu: 'M4 6h16M4 12h16M4 18h16',
  send: 'm3 3 19 9-19 9 4-9-4-9Zm4 9h15',
  info: 'M12 11v5m0-8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
  shield: 'M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z',
  image: 'M3 3h18v18H3zm0 14 6-6 5 5 3-3 4 4M8 8h.01',
  card: 'M3 5h18v14H3zm0 5h18m-14 5h4',
};

interface IconProps {
  name: string;
  size?: number;
  className?: string;
}

function Icon({
  name,
  size = 20,
  className = '',
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={`velora-icon ${className}`}
      aria-hidden="true"
    >
      <path d={paths[name] || paths.info} />
    </svg>
  );
}

export default Icon;
