import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  useEffect(() => {
    document.title = 'Not found — Hammad Khan';
    return () => {
      document.title = 'Hammad Khan — Full-Stack / Backend Software Engineer · AI Systems';
    };
  }, []);

  return (
    <section className="bg-ink p-[var(--frame)]">
      <div className="sheet !m-0 flex min-h-[calc(100svh-2*var(--frame))] flex-col justify-end bg-ember p-[var(--gutter)] text-ink">
        <p className="label">Error 404 — route not found</p>
        <h1 className="display mt-4 text-[clamp(120px,30vw,420px)]">
          Lost<span className="serif-i text-cream">?</span>
        </h1>
        <Link to="/" className="pill pill-ink mt-8 self-start">
          Back to the start
        </Link>
      </div>
    </section>
  );
};

export default NotFound;
