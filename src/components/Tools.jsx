// src/components/Tools.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toolsData } from '../constants/technologies';
import TechIcon from './TechIcon';
import CategoryIcon from './CategoryIcon';
import SectionDivider from './SectionDivider';

const filters = ['All', 'Languages', 'Frameworks', 'Databases', 'DevOps', 'AI / ML & Data'];

// ── Animation Variants ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.2 },
  },
};

const Tools = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredCategories = toolsData.filter((cat) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Languages') return cat.id === 'languages';
    if (selectedFilter === 'Frameworks') return cat.id === 'frameworks';
    if (selectedFilter === 'Databases') return cat.id === 'databases';
    if (selectedFilter === 'DevOps') return cat.id === 'devops';
    if (selectedFilter === 'AI / ML & Data') return cat.id === 'aiml';
    return true;
  });

  return (
    <section
      id="tools"
      className="section-padding bg-[#faf9f5] dark:bg-ivory-900 transition-colors duration-300 relative overflow-hidden"
    >
      {/* Background Subtle Line Art Waves */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden -z-10">
        <svg
          className="absolute -left-16 top-[15%] w-[400px] h-[800px] text-sage-500/5 dark:text-sage-500/3"
          viewBox="0 0 200 800"
          fill="none"
        >
          <path
            d="M-50 100 C 120 250, 40 450, 160 550 C 220 600, 120 680, 40 780"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.2"
          />
        </svg>
        <svg
          className="absolute -right-16 top-[25%] w-[400px] h-[800px] text-sage-500/5 dark:text-sage-500/3"
          viewBox="0 0 200 800"
          fill="none"
        >
          <path
            d="M250 100 C 80 250, 160 450, 40 550 C -20 600, 80 680, 160 780"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.2"
          />
        </svg>
      </div>

      <div className="section-container">
        {/* Section Header */}
        <div className="section-header">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="section-label"
          >
            · Tech Stack ·
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            My <span className="section-title-accent">Tools</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            Here is a curated list of technologies, frameworks, and developer utilities that I use
            to bring ideas to life.
          </motion.p>
          <SectionDivider />
        </div>

        {/* Filter Buttons with animated active indicator */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {filters.map((filter) => {
            const isActive = selectedFilter === filter;
            return (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`relative px-4 py-1.5 rounded-full text-xs font-semibold font-inter transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'text-white shadow-sm'
                    : 'bg-[#faf9f5]/60 dark:bg-ivory-950 border border-sage-100 dark:border-sage-900/60 text-sage-600 dark:text-sage-400 hover:bg-sage-100/50 dark:hover:bg-sage-950/40'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="tools-filter-pill"
                    className="absolute inset-0 bg-sage-600 dark:bg-sage-700 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {filter}
              </button>
            );
          })}
        </div>

        {/* Tech Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                layout
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className={`bg-white dark:bg-ivory-900/60 border border-sage-100/70 dark:border-sage-900/60 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(95,113,97,0.03)] hover:shadow-[0_8px_30px_-6px_rgba(95,113,97,0.08)] transition-all duration-500 flex flex-col justify-between group ${
                  category.id === 'aiml' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-sage-50 dark:bg-sage-950 flex items-center justify-center border border-sage-100 dark:border-sage-900/60 group-hover:scale-110 transition-transform duration-300">
                      <CategoryIcon id={category.id} />
                    </div>
                    <div className="flex-grow flex items-center gap-3">
                      <h3 className="text-sm font-bold text-gray-900 dark:text-white font-inter">
                        {category.title}
                      </h3>
                      <div className="flex-grow h-[1px] bg-gradient-to-r from-sage-200/50 to-transparent dark:from-sage-900/30" />
                    </div>
                  </div>

                  <div className="w-full h-[1px] bg-sage-100/40 dark:bg-sage-900/20" />

                  <div className="flex flex-wrap gap-4 pt-2">
                    {category.items.map((tech, techIdx) => (
                      <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: techIdx * 0.05 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center gap-1.5 w-16"
                      >
                        <div className="w-14 h-14 bg-white dark:bg-gray-800 border border-sage-100/70 dark:border-sage-900/40 rounded-xl flex items-center justify-center shadow-sm hover:shadow-lg hover:-translate-y-1.5 hover:border-sage-300/50 transition-all duration-300 group/logo">
                          <div className="transition-transform duration-300 group-hover/logo:scale-110">
                            <TechIcon name={tech.name} />
                          </div>
                        </div>
                        <span className="text-[10px] font-medium text-gray-500 dark:text-gray-400 font-inter text-center truncate w-full">
                          {tech.name}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-20 bg-white dark:bg-ivory-900/60 border border-sage-100/70 dark:border-sage-900/60 rounded-3xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto shadow-[0_4px_25px_-4px_rgba(95,113,97,0.04)] hover:shadow-[0_8px_30px_-6px_rgba(95,113,97,0.08)] transition-all duration-500"
        >
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-full bg-sage-50 dark:bg-sage-950 flex items-center justify-center shrink-0 border border-sage-100 dark:border-sage-900">
              <svg
                className="w-5 h-5 text-sage-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                />
              </svg>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-gray-900 dark:text-white font-inter">
                Have a project in mind?
              </h4>
              <p className="text-[10px] sm:text-xs text-gray-500 dark:text-gray-400 font-inter">
                {"Let's build something amazing together."}
              </p>
            </div>
          </div>
          <Link
            to="/contact"
            className="px-5 py-2.5 bg-sage-500 hover:bg-sage-600 dark:bg-sage-600 dark:hover:bg-sage-500 text-white text-xs font-semibold rounded-xl transition-all duration-300 flex items-center gap-1.5 active:scale-[0.97] hover:-translate-y-0.5 hover:shadow-md font-inter"
          >
            {"Let's Connect"}
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Tools;
