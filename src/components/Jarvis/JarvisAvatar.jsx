// src/components/Jarvis/JarvisAvatar.jsx
// Premium 2D Iron Man / J.A.R.V.I.S. inspired vector avatar
// Pure SVG + Framer Motion – no Three.js, no WebGL, zero crash risk
import React, { useEffect, useRef, memo } from 'react';
import { motion, useAnimation } from 'framer-motion';
import {
  floatVariants,
  waveVariants,
  nodVariants,
  scanVariants,
  glowVariants,
  blinkVariants,
} from './animations';
import './styles.css';

// ── Constants ────────────────────────────────────────────────────────────────
const SAGE = '#5f7161';
const SAGE_D = '#3d483e';
const SILVER = '#e8ece9';
const WHITE = '#f5f5f2';
const DARK_FACE = '#0f1410';
const PANEL = '#1a201b';

// ── Sub-components ────────────────────────────────────────────────────────────

/** Spinning HUD arc rings behind the avatar */
const HudRings = memo(() => (
  <svg
    viewBox="0 0 120 120"
    className="absolute inset-0 w-full h-full pointer-events-none"
    aria-hidden="true"
  >
    {/* Outer dashed ring */}
    <circle
      className="jarvis-arc"
      cx="60"
      cy="60"
      r="55"
      fill="none"
      stroke={SAGE}
      strokeWidth="0.6"
      strokeOpacity="0.25"
      strokeDasharray="4 8"
    />
    {/* Middle solid arc segment */}
    <circle
      className="jarvis-arc-reverse"
      cx="60"
      cy="60"
      r="47"
      fill="none"
      stroke={SAGE}
      strokeWidth="0.8"
      strokeOpacity="0.18"
      strokeDasharray="20 100"
      strokeLinecap="round"
    />
    {/* Inner tick marks */}
    {Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2;
      const r1 = 38,
        r2 = 41;
      return (
        <line
          key={i}
          x1={60 + r1 * Math.cos(angle)}
          y1={60 + r1 * Math.sin(angle)}
          x2={60 + r2 * Math.cos(angle)}
          y2={60 + r2 * Math.sin(angle)}
          stroke={SAGE}
          strokeWidth="0.8"
          strokeOpacity="0.3"
        />
      );
    })}
  </svg>
));
HudRings.displayName = 'HudRings';

/** The blinking eyes */
const Eyes = memo(({ scanControls }) => {
  const leftControls = useAnimation();
  const rightControls = useAnimation();
  const blinkTimer = useRef(null);

  // Periodic auto-blink
  useEffect(() => {
    const scheduleBlink = () => {
      // Random interval between 2.5s and 5.5s
      const delay = 2500 + Math.random() * 3000;
      blinkTimer.current = setTimeout(async () => {
        await Promise.all([leftControls.start('blink'), rightControls.start('blink')]);
        await Promise.all([leftControls.start('open'), rightControls.start('open')]);
        scheduleBlink();
      }, delay);
    };
    scheduleBlink();
    return () => clearTimeout(blinkTimer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.g className="jarvis-eye-group" animate={scanControls} variants={scanVariants}>
      {/* Left eye */}
      <motion.g
        variants={blinkVariants}
        initial="open"
        animate={leftControls}
        style={{ originX: '38px', originY: '52px' }}
      >
        {/* Eye socket */}
        <ellipse cx="38" cy="52" rx="8" ry="5.5" fill={PANEL} />
        {/* Iris glow */}
        <ellipse cx="38" cy="52" rx="5.5" ry="3.8" fill={SAGE} className="jarvis-eye-glow" />
        {/* Pupil */}
        <ellipse cx="38" cy="52" rx="2.5" ry="2" fill={DARK_FACE} />
        {/* Specular */}
        <ellipse cx="36.5" cy="50.8" rx="1.2" ry="0.8" fill="rgba(255,255,255,0.55)" />
      </motion.g>

      {/* Right eye */}
      <motion.g
        variants={blinkVariants}
        initial="open"
        animate={rightControls}
        style={{ originX: '62px', originY: '52px' }}
      >
        <ellipse cx="62" cy="52" rx="8" ry="5.5" fill={PANEL} />
        <ellipse cx="62" cy="52" rx="5.5" ry="3.8" fill={SAGE} className="jarvis-eye-glow" />
        <ellipse cx="62" cy="52" rx="2.5" ry="2" fill={DARK_FACE} />
        <ellipse cx="60.5" cy="50.8" rx="1.2" ry="0.8" fill="rgba(255,255,255,0.55)" />
      </motion.g>
    </motion.g>
  );
});
Eyes.displayName = 'Eyes';

// ── Main Avatar ───────────────────────────────────────────────────────────────
const JarvisAvatar = memo(({ animationKey, size = 100 }) => {
  const bodyControls = useAnimation();
  const armControls = useAnimation();
  const glowControls = useAnimation();
  const scanControls = useAnimation();

  // Map animation key → control sequences
  useEffect(() => {
    if (!animationKey) return;

    const run = async () => {
      switch (animationKey) {
        case 'wave':
          await armControls.start('wave');
          armControls.start('idle');
          break;
        case 'nod':
          await bodyControls.start('nod');
          bodyControls.start('idle');
          break;
        case 'scan':
          glowControls.start('pulse');
          await scanControls.start('scan');
          scanControls.start('idle');
          glowControls.start('idle');
          break;
        case 'point':
          await armControls.start('wave');
          armControls.start('idle');
          break;
        default:
          break;
      }
    };
    run();
    // armControls etc. are stable objects, animationKey is the trigger
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [animationKey]);

  return (
    <div
      style={{ width: size, height: size }}
      className="relative select-none"
      aria-label="Jarvis AI assistant avatar"
      aria-hidden="true"
    >
      {/* HUD decoration rings */}
      <HudRings />

      {/* Glow backdrop */}
      <motion.div
        variants={glowVariants}
        initial="idle"
        animate={glowControls}
        className="absolute inset-3 rounded-full bg-sage-500/10 dark:bg-sage-600/15 blur-md"
      />

      {/* Float wrapper */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute inset-0 flex items-center justify-center"
      >
        {/* Body nod wrapper */}
        <motion.div
          variants={nodVariants}
          initial="idle"
          animate={bodyControls}
          style={{ perspective: 400 }}
        >
          {/* SVG avatar */}
          <svg
            viewBox="0 0 100 100"
            width={size * 0.72}
            height={size * 0.72}
            overflow="visible"
            className="relative z-10 jarvis-bracket"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* ── HEAD / HELMET ── */}
            {/* Outer helmet shell */}
            <rect x="22" y="18" width="56" height="54" rx="18" fill={SILVER} />

            {/* Helmet visor frame – dark glossy */}
            <rect x="26" y="28" width="48" height="30" rx="10" fill={DARK_FACE} />

            {/* Visor inner glow gradient */}
            <rect
              x="27"
              y="29"
              width="46"
              height="28"
              rx="9"
              fill="url(#visorGrad)"
              opacity="0.9"
            />

            {/* Helmet top accent ridge */}
            <rect x="36" y="18" width="28" height="4" rx="2" fill={SAGE} opacity="0.7" />

            {/* Side accent lines */}
            <line
              x1="22"
              y1="38"
              x2="26"
              y2="38"
              stroke={SAGE}
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />
            <line
              x1="74"
              y1="38"
              x2="78"
              y2="38"
              stroke={SAGE}
              strokeWidth="1.5"
              strokeOpacity="0.6"
            />

            {/* Cheek vents */}
            <rect x="22" y="46" width="5" height="1.5" rx="0.8" fill={SAGE} opacity="0.5" />
            <rect x="22" y="49" width="4" height="1.5" rx="0.8" fill={SAGE} opacity="0.35" />
            <rect x="73" y="46" width="5" height="1.5" rx="0.8" fill={SAGE} opacity="0.5" />
            <rect x="73" y="49" width="4" height="1.5" rx="0.8" fill={SAGE} opacity="0.35" />

            {/* Chin plate */}
            <rect
              x="32"
              y="58"
              width="36"
              height="12"
              rx="8"
              fill={SILVER}
              stroke={SAGE}
              strokeWidth="0.5"
              strokeOpacity="0.3"
            />

            {/* Chin center line */}
            <line
              x1="50"
              y1="59"
              x2="50"
              y2="69"
              stroke={SAGE}
              strokeWidth="0.6"
              strokeOpacity="0.35"
            />

            {/* ── EYES ── */}
            <Eyes animationKey={animationKey} scanControls={scanControls} />

            {/* ── MOUTH / VOCAL GRID ── */}
            {/* Horizontal grill bars */}
            <rect x="38" y="62.5" width="24" height="1.4" rx="0.7" fill={SAGE} opacity="0.45" />
            <rect x="40" y="64.8" width="20" height="1.2" rx="0.6" fill={SAGE} opacity="0.3" />
            <rect x="42" y="66.8" width="16" height="1.0" rx="0.5" fill={SAGE} opacity="0.2" />

            {/* ── NECK ── */}
            <rect x="44" y="71" width="12" height="6" rx="3" fill={SILVER} />
            <rect x="46" y="72" width="8" height="4" rx="2" fill={SAGE} opacity="0.25" />

            {/* ── SHOULDER / ARM (right – the waving arm) ── */}
            <motion.g
              variants={waveVariants}
              initial="idle"
              animate={armControls}
              style={{ originX: '78px', originY: '78px' }}
            >
              <ellipse cx="78" cy="78" rx="7" ry="6" fill={SILVER} />
              <rect x="80" y="78" width="14" height="8" rx="4" fill={SILVER} />
              <rect x="92" y="76" width="8" height="12" rx="4" fill={SILVER} />
              {/* Hand arc glow */}
              <path
                d="M 93 80 Q 97 76, 100 80"
                stroke={SAGE}
                strokeWidth="1.2"
                strokeOpacity="0.5"
                strokeLinecap="round"
              />
            </motion.g>

            {/* ── LEFT SHOULDER (static) ── */}
            <ellipse cx="22" cy="78" rx="7" ry="6" fill={SILVER} />
            <rect x="8" cy="78" width="14" height="8" rx="4" fill={SILVER} />

            {/* ── CHEST PLATE ── */}
            <rect x="30" y="77" width="40" height="22" rx="8" fill={SILVER} />

            {/* Chest arc reactor */}
            <circle cx="50" cy="87" r="6" fill={PANEL} />
            <circle
              cx="50"
              cy="87"
              r="4.2"
              fill={SAGE}
              className="jarvis-eye-glow"
              opacity="0.85"
            />
            <circle cx="50" cy="87" r="2.2" fill={WHITE} opacity="0.9" />

            {/* Chest horizontal accent */}
            <line
              x1="30"
              y1="83"
              x2="44"
              y2="83"
              stroke={SAGE}
              strokeWidth="0.8"
              strokeOpacity="0.4"
            />
            <line
              x1="56"
              y1="83"
              x2="70"
              y2="83"
              stroke={SAGE}
              strokeWidth="0.8"
              strokeOpacity="0.4"
            />

            {/* ── DEFS ── */}
            <defs>
              <radialGradient id="visorGrad" cx="50%" cy="35%" r="55%">
                <stop offset="0%" stopColor={SAGE_D} stopOpacity="0.5" />
                <stop offset="60%" stopColor={DARK_FACE} stopOpacity="0.9" />
                <stop offset="100%" stopColor={DARK_FACE} stopOpacity="1" />
              </radialGradient>
            </defs>
          </svg>

          {/* Bracket decoration overlay (CSS ::before/::after) */}
          <div
            className="jarvis-bracket absolute inset-0 pointer-events-none"
            style={{ width: size * 0.72, height: size * 0.72 }}
          />
        </motion.div>
      </motion.div>

      {/* Outer glow ring */}
      <div
        className="jarvis-glow-ring absolute inset-2 rounded-full pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
});

JarvisAvatar.displayName = 'JarvisAvatar';
export default JarvisAvatar;
