import { useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { skills } from '../data/profile';
import { useMedia } from '../hooks/useMedia';
import { describeTool, toolboxColor } from './toolboxData';
import ToolboxIcon from './ToolboxIcon';
import './Toolbox.css';

const TOOLS = skills.flatMap((group, groupIndex) =>
  group.items.map((name, itemIndex) => ({
    name,
    group: group.group,
    groupIndex,
    itemIndex,
    ...describeTool(name),
  }))
);
const ACCENTS = ['#dfb76a', 'var(--ember)', '#84bec8', '#94b99b', '#c4aac9', '#e3a181', '#b0b7c1'];
const pad = (value) => String(value).padStart(2, '0');

export default function Toolbox() {
  const [groupIndex, setGroupIndex] = useState(0);
  const [selection, setSelection] = useState(TOOLS[0].name);
  const [query, setQuery] = useState('');
  const search = useRef(null);
  const reduced = useReducedMotion();
  const compact = useMedia('(max-width: 639px)');
  const id = `toolbox-${useId().replace(/:/g, '')}`;
  const searching = Boolean(query.trim());
  const visible = useMemo(() => {
    const terms = query.toLocaleLowerCase().trim().split(/\s+/);
    return TOOLS.filter((tool) =>
      searching
        ? terms.every((term) => `${tool.name} ${tool.group}`.toLocaleLowerCase().includes(term))
        : tool.groupIndex === groupIndex
    );
  }, [groupIndex, query, searching]);
  const selected = visible.find((tool) => tool.name === selection) ?? visible[0];

  const chooseGroup = (index) => {
    setGroupIndex(index);
    setQuery('');
    setSelection(skills[index].items[0]);
  };
  const clear = () => {
    setQuery('');
    search.current?.focus();
  };

  const choices = (
    <div className="toolbox__choices" key="choices">
      <div className="toolbox__list-heading">
        <span>{searching ? 'Search index' : 'In this discipline'}</span>
        <span>Select a tool to inspect ↙</span>
      </div>
      <ul
        className="toolbox__tools"
        aria-label={searching ? 'Matching tools' : `${skills[groupIndex].group} tools`}
      >
        {visible.map((tool) => (
          <li key={tool.name}>
            <button
              type="button"
              aria-pressed={selected?.name === tool.name}
              onClick={() => setSelection(tool.name)}
              style={{ '--brand': toolboxColor(tool.icon) }}
            >
              <ToolboxIcon icon={tool.icon} />
              <span>{tool.name}</span>
              <span className="toolbox__tool-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section className="toolbox" aria-labelledby={`${id}-title`}>
      <div className="toolbox__heading">
        <h3 id={`${id}-title`} className="display text-[clamp(48px,6vw,96px)]">
          Full <span className="serif-i text-ember">toolbox</span>
        </h3>
        <p className="label text-cream/60">fig. 02b — technical skills</p>
      </div>

      <div className="toolbox__edition">
        <span>{pad(TOOLS.length)} tools &amp; practices</span>
        <span>One engineering practice.</span>
      </div>
      <div className="toolbox__layout">
        <nav className="toolbox__index" aria-label="Toolbox categories">
          {skills.map((group, index) => (
            <button
              key={group.group}
              type="button"
              aria-pressed={!searching && index === groupIndex}
              aria-controls={`${id}-results`}
              onClick={() => chooseGroup(index)}
            >
              {!searching && index === groupIndex && (
                <motion.span
                  className="toolbox__index-marker"
                  layoutId={`${id}-marker`}
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 30 }
                  }
                />
              )}
              <span className="toolbox__index-number">{pad(index + 1)}</span>
              <span>{group.group}</span>
              <span className="toolbox__index-count">{pad(group.items.length)}</span>
            </button>
          ))}
        </nav>

        <div
          className="toolbox__body"
          id={`${id}-results`}
          role="region"
          aria-label={searching ? 'Toolbox search results' : skills[groupIndex].group}
        >
          <div className="toolbox__toolbar">
            <label className="toolbox__mobile-category">
              Explore a discipline
              <select
                value={searching ? '' : groupIndex}
                onChange={(event) => chooseGroup(Number(event.target.value))}
              >
                {searching && (
                  <option value="" disabled>
                    Search results
                  </option>
                )}
                {skills.map((group, index) => (
                  <option key={group.group} value={index}>
                    {pad(index + 1)} / {group.group} ({group.items.length})
                  </option>
                ))}
              </select>
            </label>
            <div className="toolbox__search">
              <ToolboxIcon icon="search" />
              <input
                ref={search}
                type="search"
                value={query}
                autoComplete="off"
                spellCheck={false}
                maxLength={120}
                aria-label={`Search all ${TOOLS.length} tools`}
                placeholder="Find a tool…"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelection('');
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Escape') clear();
                }}
              />
              {query && (
                <button type="button" onClick={clear} aria-label="Clear search">
                  ×
                </button>
              )}
            </div>
            <p className="toolbox__result-count" role="status">
              {searching
                ? `${visible.length} ${visible.length === 1 ? 'match' : 'matches'}`
                : `${pad(groupIndex + 1)} / ${skills[groupIndex].group}`}
            </p>
          </div>

          {compact && choices}
          <div
            key="specimen"
            className="toolbox__specimen"
            style={{ '--toolbox-accent': ACCENTS[selected?.groupIndex ?? groupIndex] }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <motion.div
                  key={selected.name}
                  className="toolbox__specimen-content"
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.14 }}
                >
                  <div className="toolbox__proof" aria-hidden="true">
                    <span className="toolbox__proof-notation">
                      HK — {pad(selected.groupIndex + 1)}.{pad(selected.itemIndex + 1)}
                    </span>
                    <motion.div
                      className="toolbox__proof-print"
                      initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
                      animate={{ clipPath: 'inset(0 0 0% 0)' }}
                      transition={{ duration: reduced ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ToolboxIcon icon={selected.icon} />
                    </motion.div>
                    <span className="toolbox__proof-baseline">
                      <i />
                      Technical index
                    </span>
                  </div>
                  <div className="toolbox__description">
                    <p className="toolbox__eyebrow">
                      {selected.group}{' '}
                      <span>
                        {pad(TOOLS.indexOf(selected) + 1)} / {TOOLS.length}
                      </span>
                    </p>
                    <h4>{selected.name}</h4>
                    <p className="toolbox__purpose">{selected.purpose}</p>
                    {selected.reference && (
                      <a href={selected.reference} target="_blank" rel="noopener noreferrer">
                        Open documentation <span aria-hidden="true">↗</span>
                        <span className="sr-only"> for {selected.name} (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  className="toolbox__empty"
                  initial={false}
                  animate={{ opacity: 1 }}
                >
                  <p className="serif-i">No matching tools.</p>
                  <p>Try a technology name or a discipline.</p>
                  <button type="button" onClick={clear}>
                    Clear search ↗
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {!compact && choices}
        </div>
      </div>
    </section>
  );
}
