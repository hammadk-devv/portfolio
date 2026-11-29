import { motion } from 'framer-motion';
import { lineReveal } from '../lib/motion';

/**
 * Heading lines that slide up out of their own clip box when scrolled into view.
 * The observer sits on the unclipped outer element (a clipped child never
 * "intersects"); lines inherit the state through variants.
 */
const Reveal = ({ as = 'h2', lines, className = '', lineClassName = '' }) => {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    >
      {lines.map((line, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.06em] ${lineClassName}`}>
          <motion.span className="block" variants={lineReveal} custom={i}>
            {line}
          </motion.span>{' '}
        </span>
      ))}
    </Tag>
  );
};

export default Reveal;
