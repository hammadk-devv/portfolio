import marks from '../assets/toolbox-marks.svg';

// Capability symbols are intentionally not presented as vendor logos.
const SYMBOLS = {
  database: 'M4 6c0-4 16-4 16 0s-16 4-16 0Zm0 0v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0',
  endpoints: 'M4 5h6v5H4ZM14 14h6v5h-6ZM7 10v7h7M10 7h7v7',
  webhook: 'M7 6a4 4 0 1 0 1 8M17 9a4 4 0 1 1-5 5M6 18l5-6m3-3 4-4',
  migration: 'M4 5h12M4 9h8M4 13h8M13 18h7m-3-3 3 3-3 3M7 2 4 5l3 3',
  retrieval: 'M4 3h11v5M4 3v17h13M8 7h4M8 11h3M8 15h3M17 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm3 7 3 4',
  search: 'M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm5 12 6 6',
  schema: 'M7 3H4v7l-2 2 2 2v7h3M17 3h3v7l2 2-2 2v7h-3M9 8h6M9 12h6M9 16h4',
  vectors: 'M4 5h5v5H4ZM15 3h5v5h-5ZM7 15h5v5H7ZM17 15h3v5h-3ZM9 7l6-2M7 10l2 5M12 17h5',
  isolation: 'M3 4h7v16H3ZM14 4h7v16h-7M12 1v22M6 8h1m10 0h1M6 12h1m10 0h1',
  limiter: 'M4 18V6M20 18V6M8 16V9m4 7V4m4 12V7M2 20h20',
  repeat: 'M19 8a8 8 0 1 0 1 8M19 3v5h-5M8 12l3 3 5-6',
  verified: 'M12 2 3 6v6c0 5 9 10 9 10s9-5 9-10V6ZM7 12l3 3 7-7',
  network: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM2 12h20M12 2c-6 6-6 14 0 20 6-6 6-14 0-20',
};

export default function ToolboxIcon({ icon, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {SYMBOLS[icon] ? (
        <path
          d={SYMBOLS[icon]}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <use href={`${marks}#${icon}`} fill="currentColor" />
      )}
    </svg>
  );
}
