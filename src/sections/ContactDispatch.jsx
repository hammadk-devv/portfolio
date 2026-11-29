import { motion, useReducedMotion } from 'framer-motion';

export default function ContactDispatch({ ready, status }) {
  const reduced = useReducedMotion();
  const sent = status === 'sent';
  return (
    <div className="contact-dispatch" data-status={status}>
      <svg viewBox="0 0 240 160" fill="none" aria-hidden="true">
        <motion.path
          className="contact-dispatch__outline"
          animate={{ d: sent ? 'M27 58L120 58L213 58V146H27Z' : 'M27 58L120 8L213 58V146H27Z' }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        />
        <motion.g animate={{ y: sent ? 25 : 0 }} transition={{ duration: reduced ? 0 : 0.6 }}>
          <path className="contact-dispatch__paper" d="M53 90V29h134v61l-67 38Z" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <path className="contact-dispatch__rule" d={`M74 ${49 + i * 17}h92`} />
              <path
                className="contact-dispatch__ink"
                d={`M74 ${49 + i * 17}h92`}
                pathLength="1"
                strokeDasharray="1"
                style={{ strokeDashoffset: ready[i] ? 0 : 1 }}
              />
            </g>
          ))}
        </motion.g>
        <path
          className="contact-dispatch__front"
          d="m27 58 93 64 93-64v88H27ZM27 146l65-44m121 44-65-44"
        />
        <motion.path
          className="contact-dispatch__flap"
          animate={{
            d: sent ? 'M27 58L120 122L213 58' : 'M27 58L120 8L213 58',
            opacity: sent ? 1 : 0,
          }}
          transition={{ duration: reduced ? 0 : 0.65 }}
        />
        <g className="contact-dispatch__stamp">
          <circle cx="177" cy="115" r="22" />
          <path d="m166 115 7 7 15-16" />
        </g>
      </svg>
      <div>
        <p className="label">
          {sent
            ? 'Note received'
            : status === 'sending'
              ? 'Sending your note'
              : 'A note in the making'}
        </p>
        <p className="contact-dispatch__caption">
          {sent
            ? 'The conversation begins.'
            : status === 'sending'
              ? 'From your desk to mine.'
              : `${ready.filter(Boolean).length} of 3 essentials ready.`}
        </p>
      </div>
    </div>
  );
}
