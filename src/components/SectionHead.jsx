/** Spec-sheet style section marker: § number, name, and a hairline rule. */
const SectionHead = ({ n, title, tone = 'ink' }) => (
  <div
    className={`label flex items-center gap-4 ${tone === 'ink' ? 'text-ink/60' : 'text-cream/55'}`}
  >
    <span className="text-ember">§{n}</span>
    <span>{title}</span>
    <span className={`h-px flex-1 ${tone === 'ink' ? 'bg-ink/15' : 'bg-cream/15'}`} />
  </div>
);

export default SectionHead;
