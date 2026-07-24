// src/components/Experience.jsx
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import SectionDivider from './SectionDivider';

const experiences = [
  {
    id: 1,
    title: 'Software Engineering Student',
    company: 'BS Software Engineering',
    location: 'Islamabad, Pakistan',
    period: '2022 – Present',
    type: 'Education',
    description: [
      'Building a strong foundation in software engineering principles, algorithms, and system design.',
      'Developing expertise in full-stack web development through practical, project-based learning.',
      'Applying modern development practices to build scalable software and AI-driven applications.',
    ],
  },
  {
    id: 2,
    title: 'Independent Full-Stack Developer',
    company: 'Personal Projects & Self-Directed Learning',
    location: 'Remote',
    period: '2024 – Present',
    type: 'Independent',
    description: [
      'Designing and developing full-stack applications using React, Node.js, Express, and MongoDB.',
      'Implementing secure RESTful APIs, responsive user interfaces, and scalable application architectures.',
      'Applying modern development workflows including Git, GitHub Actions, CI/CD, Docker, deployment, and performance optimization.',
    ],
  },
  {
    id: 3,
    title: 'AI & Computer Vision Research',
    company: 'Final Year Project',
    location: 'Islamabad, Pakistan',
    period: '2025 – Present',
    type: 'Research',
    description: [
      'Developing an AI-powered fabric defect detection system using YOLOv8 for industrial quality inspection.',
      'Working with computer vision, dataset preparation, model training, and performance evaluation.',
      'Exploring efficient AI deployment strategies and real-time inference for edge computing environments.',
    ],
  },
];

// ── Animation Variants ──────────────────────────────────────────────────────
const cardVariants = {
  hiddenLeft: { opacity: 0, x: -50 },
  hiddenRight: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const nodeVariants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 20,
    },
  },
};

/**
 * Animated timeline progress line that grows with scroll
 */
const TimelineProgress = ({ containerRef }) => {
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] origin-top transform -translate-x-1/2 bg-sage-500/40 dark:bg-sage-400/30"
      style={{ scaleY }}
    />
  );
};

const Experience = () => {
  const timelineRef = React.useRef(null);

  return (
    <section
      id="experience"
      className="section-padding bg-ivory-50 dark:bg-ivory-900 relative overflow-hidden transition-colors duration-300"
    >
      {/* Background Subtle Line Art Waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[30%] left-[20%] w-[45vw] h-[45vw] bg-sage-100/10 dark:bg-sage-900/5 rounded-full blur-[120px]" />

        <svg
          className="absolute -left-16 top-[15%] w-[400px] h-[800px] text-sage-500/10 dark:text-sage-500/5"
          viewBox="0 0 200 800"
          fill="none"
        >
          <path
            d="M-50 100 C 120 250, 40 450, 160 550 C 220 600, 120 680, 40 780"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
          <path
            d="M-60 115 C 110 265, 30 465, 150 565 C 210 615, 110 695, 30 795"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
        </svg>
        <svg
          className="absolute -right-16 top-[25%] w-[400px] h-[800px] text-sage-500/10 dark:text-sage-500/5"
          viewBox="0 0 200 800"
          fill="none"
        >
          <path
            d="M250 100 C 80 250, 160 450, 40 550 C -20 600, 80 680, 160 780"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.3"
          />
          <path
            d="M260 115 C 90 265, 170 465, 50 565 C -10 615, 90 695, 170 795"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.2"
          />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section-label"
          >
            · Experience ·
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            Work <span className="section-title-accent">Experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            My professional journey in software development and AI
          </motion.p>
          <SectionDivider />
        </div>

        {/* Timeline Container */}
        <div className="relative" ref={timelineRef}>
          {/* Static background track line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-sage-100 via-sage-500/15 to-sage-100 dark:from-sage-900/10 dark:via-sage-500/10 dark:to-sage-900/10 transform -translate-x-1/2" />

          {/* Animated progress line */}
          <TimelineProgress containerRef={timelineRef} />

          <div className="space-y-12 md:space-y-16">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  key={exp.id}
                  className={`relative flex flex-col md:flex-row items-stretch w-full ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Card Container */}
                  <div className="w-full md:w-[calc(50%-2.5rem)] pl-10 md:pl-0">
                    <motion.div
                      initial={isEven ? 'hiddenLeft' : 'hiddenRight'}
                      whileInView="visible"
                      variants={cardVariants}
                      viewport={{ once: true, margin: '-80px' }}
                      className="bg-white dark:bg-ivory-900/60 border border-sage-100 dark:border-sage-900/60 rounded-2xl p-6 md:p-8 shadow-[0_4px_20px_-4px_rgba(95,113,97,0.05)] hover:shadow-[0_12px_40px_-8px_rgba(95,113,97,0.1)] hover:-translate-y-1 transition-all duration-500 relative group"
                    >
                      <div className="flex items-start gap-4">
                        {/* Elegant Minimal Icon Badge */}
                        <div className="w-11 h-11 rounded-xl bg-sage-50 dark:bg-sage-950/60 border border-sage-100 dark:border-sage-900/40 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:rotate-[-3deg] transition-all duration-500">
                          <FaBriefcase className="text-sage-500 text-base" />
                        </div>
                        {/* Title & Company */}
                        <div className="space-y-1">
                          <h3 className="text-lg font-bold text-gray-900 dark:text-white leading-snug">
                            {exp.title}
                          </h3>
                          <p className="text-sm font-semibold text-sage-600 dark:text-[#a3b899]">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      {/* Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] sm:text-xs text-gray-400 dark:text-gray-500 mt-4 font-inter">
                        <span className="flex items-center gap-1.5">
                          <FaCalendarAlt className="text-sage-500/70 text-[10px]" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FaMapMarkerAlt className="text-sage-500/70 text-[10px]" />
                          {exp.location}
                        </span>
                        <span className="px-2 py-0.5 text-[9px] font-medium tracking-wide uppercase bg-sage-50 dark:bg-sage-950/60 text-sage-600 dark:text-[#a3b899] border border-sage-100 dark:border-sage-900/30 rounded-full">
                          {exp.type}
                        </span>
                      </div>

                      {/* Description Bullet Points */}
                      <ul className="space-y-3 mt-5 pt-5 border-t border-gray-100 dark:border-gray-900/40 font-inter">
                        {exp.description.map((item, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                            viewport={{ once: true }}
                            className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 flex items-start gap-2.5 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-sage-500 mt-2 shrink-0 opacity-70" />
                            <span>{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>

                  {/* Central Timeline Node */}
                  <div className="absolute left-4 md:left-1/2 transform -translate-x-1/2 flex items-center justify-center z-10 top-8 md:top-1/2 md:-translate-y-1/2">
                    <motion.div
                      variants={nodeVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true }}
                      className="w-5 h-5 rounded-full bg-[#faf9f5] dark:bg-ivory-900 border-2 border-sage-500 flex items-center justify-center shadow-[inset_0_1px_3px_rgba(0,0,0,0.1),0_0_12px_rgba(95,113,97,0.2)] cursor-default hover:scale-125 transition-transform duration-300"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-sage-500" />
                    </motion.div>
                  </div>

                  {/* Dummy Space Element for Alternating Layout */}
                  <div className="hidden md:block w-[calc(50%-2.5rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
