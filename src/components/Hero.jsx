// src/components/Hero.jsx
import React, { Suspense, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion';
import {
  FaDownload,
  FaArrowRight,
  FaFolderOpen,
  FaBriefcase,
  FaCode,
  FaUsers,
} from 'react-icons/fa';
import { socialLinks } from '../constants/social';

// Lazy load the 3D Scene to optimize initial FCP and keep main bundle lightweight
const ThreeDScene = React.lazy(() => import('./ThreeDText'));

const stats = [
  { value: 20, suffix: '+', label: 'Projects Completed', icon: FaFolderOpen },
  { value: 3, suffix: '+', label: 'Years Experience', icon: FaBriefcase },
  { value: 500, suffix: '+', label: 'Commits on GitHub', icon: FaCode },
  { value: 10, suffix: '+', label: 'Happy Clients', icon: FaUsers },
];

// ── Animation Variants ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const scaleInVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ── Animated Counter Component ──────────────────────────────────────────────
const AnimatedCounter = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const motionValue = useMotionValue(0);
  const rounded = useTransform(motionValue, (v) => Math.round(v));

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration: 1.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      });
    }
  }, [isInView, motionValue, value]);

  // Subscribe to rounded value changes to update DOM
  useEffect(() => {
    const unsubscribe = rounded.on('change', (v) => {
      if (ref.current) {
        ref.current.textContent = v + suffix;
      }
    });
    return unsubscribe;
  }, [rounded, suffix]);

  return (
    <span
      ref={ref}
      className="text-xl sm:text-2xl font-semibold text-gray-900 dark:text-white leading-none font-playfair tracking-tight"
    >
      0{suffix}
    </span>
  );
};

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen pt-28 pb-10 lg:pb-12 relative overflow-x-hidden transition-colors duration-300"
    >
      {/* Background Polish: soft radial gradients and faint sage highlights */}
      <div className="absolute inset-0 bg-[#faf9f5] dark:bg-ivory-900 pointer-events-none -z-20" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sage-100/30 via-[#faf9f5] to-transparent dark:from-sage-950/15 dark:via-ivory-900 pointer-events-none -z-20" />

      <div className="absolute top-[20%] right-[10%] w-[35vw] h-[35vw] bg-sage-200/10 dark:bg-sage-900/5 rounded-full blur-[100px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[5%] w-[40vw] h-[40vw] bg-sage-300/5 dark:bg-sage-950/5 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="section-container w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left Column - Typographic & Call to Action Block */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 space-y-6 md:space-y-8"
          >
            {/* Status Pill Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-sage-100 dark:bg-sage-600/20 rounded-full border border-sage-500/10 transition-colors duration-300">
                <span className="w-1.5 h-1.5 bg-sage-500 dark:bg-sage-400 rounded-full animate-pulse" />
                <span className="text-[10px] font-semibold text-sage-600 dark:text-[#a3b899] tracking-wider uppercase font-inter">
                  Open to Opportunities
                </span>
              </div>
            </motion.div>

            {/* Typography Header */}
            <motion.h1 variants={itemVariants} className="space-y-2">
              <span className="block text-xs sm:text-sm font-inter font-light tracking-[0.2em] text-gray-400 dark:text-gray-500 uppercase">
                {"Hi, I'm"}
              </span>
              <span className="block text-5xl sm:text-6xl md:text-7xl font-playfair font-normal leading-[1.05] text-gray-900 dark:text-white tracking-tight">
                Hammad{' '}
                <span className="text-sage-600 dark:text-[#a3b899] italic font-medium">Khan</span>
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={itemVariants}
              className="text-[11px] sm:text-xs font-light text-gray-500 dark:text-gray-400 tracking-[0.22em] uppercase font-inter leading-relaxed opacity-90"
            >
              Software Engineer &bull; Full-Stack Developer &bull; AI/ML Specialist
            </motion.p>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base sm:text-lg text-gray-600 dark:text-gray-400 font-inter max-w-xl leading-relaxed"
            >
              I build scalable, intelligent and user-centered digital solutions that create real
              impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
              <a
                href="/Hammad_Khan_Resume.pdf"
                download
                className="group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-sage-500 dark:bg-sage-600 text-white font-semibold rounded-xl hover:bg-sage-600 dark:hover:bg-sage-500 shadow-sm shadow-sage-500/10 hover:shadow-lg hover:shadow-sage-500/25 active:scale-[0.97] hover:-translate-y-1 transition-all duration-300 text-xs sm:text-sm font-inter"
              >
                <FaDownload className="text-xs transition-transform duration-300 group-hover:scale-110" />
                Download Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-transparent text-sage-600 dark:text-[#a3b899] border-2 border-sage-500/15 dark:border-sage-400/15 hover:border-sage-500 dark:hover:border-sage-400 hover:bg-sage-500/5 dark:hover:bg-sage-400/5 font-semibold rounded-xl active:scale-[0.97] hover:-translate-y-1 transition-all duration-300 text-xs sm:text-sm font-inter group"
              >
                {"Let's Connect"}
                <FaArrowRight className="text-xs transition-transform duration-300 group-hover:translate-x-1.5" />
              </a>
            </motion.div>

            {/* Social Connects */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-4 pt-6 border-t border-gray-200/50 dark:border-gray-800/50"
            >
              <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest font-inter">
                Connect with me:
              </span>
              <div className="flex gap-3">
                {Object.entries(socialLinks).map(([key, item]) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={key}
                      href={item.url}
                      target={key === 'email' || key === 'phone' ? undefined : '_blank'}
                      rel={key === 'email' || key === 'phone' ? undefined : 'noopener noreferrer'}
                      className="p-2.5 bg-white/40 dark:bg-gray-850/40 backdrop-blur-md text-gray-500 dark:text-gray-400 hover:bg-sage-500 hover:text-white dark:hover:bg-sage-600 dark:hover:text-white border border-gray-200/25 dark:border-gray-700/25 rounded-xl hover:-translate-y-1 hover:rotate-[-4deg] active:scale-95 transition-all duration-300 hover:shadow-lg hover:shadow-sage-500/20"
                      aria-label={item.label}
                    >
                      <Icon size={15} />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Illustration */}
          <motion.div
            variants={scaleInVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 h-[440px] sm:h-[520px] lg:h-[640px] relative w-full gpu-accelerated"
          >
            <Suspense
              fallback={
                <div className="w-full h-full flex items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-6 h-6 border-2 border-sage-500 border-t-transparent rounded-full animate-spin" />
                    <span className="text-[9px] font-semibold text-sage-600 dark:text-[#a3b899] tracking-widest uppercase animate-pulse font-inter">
                      Initializing Engine...
                    </span>
                  </div>
                </div>
              }
            >
              <ThreeDScene />
            </Suspense>
          </motion.div>
        </div>

        {/* Stats Bar with Animated Counters */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          viewport={{ once: true, margin: '-80px' }}
          className="mt-16 lg:mt-24 border border-gray-200/30 dark:border-gray-800/30 rounded-2xl bg-white/40 dark:bg-gray-800/20 backdrop-blur-md p-5 lg:p-6 shadow-sm"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 md:gap-y-0">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={`flex items-center gap-4 px-2 md:px-6 md:border-r border-gray-200/20 dark:border-gray-800/20 last:border-none ${
                  idx % 2 !== 0 ? 'pl-6 md:pl-8' : 'md:pl-6'
                }`}
              >
                <div className="p-2.5 bg-sage-50/80 dark:bg-sage-600/10 rounded-lg text-sage-500 dark:text-[#a3b899] shrink-0 border border-sage-500/5">
                  <stat.icon size={16} />
                </div>
                <div>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <div className="text-[10px] sm:text-xs text-gray-400 dark:text-gray-500 mt-1 font-inter font-medium tracking-wide uppercase">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
