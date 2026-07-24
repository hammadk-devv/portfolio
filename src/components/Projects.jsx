// src/components/Projects.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../constants/projects';
import { toolsData } from '../constants/technologies';
import TechIcon from './TechIcon';
import CategoryIcon from './CategoryIcon';
import SectionDivider from './SectionDivider';

// Category label mappings
const categories = {
  1: 'AI / Computer Vision',
  2: 'AI / Backend',
  3: 'AI / Finance',
  4: 'Full-Stack',
};

const filters = ['All', 'Full Stack', 'AI/ML', 'Backend', 'Tools'];

// ── Animation Variants ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: { duration: 0.25 },
  },
};

const toolCardVariants = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.2 },
  },
};

const ProjectIllustration = ({ id }) => {
  switch (id) {
    case 1: // TexVision
      return (
        <svg
          className="w-16 h-16 text-sage-500/70"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="8" y="8" width="48" height="48" rx="8" strokeOpacity="0.2" />
          <path
            d="M20 8v48M32 8v48M44 8v48M8 20h48M8 32h48M8 44h48"
            strokeOpacity="0.1"
            strokeDasharray="2 2"
          />
          <circle cx="28" cy="28" r="8" className="text-sage-500" strokeWidth="2" />
          <path d="M28 16v24M16 28h24" strokeOpacity="0.4" />
          <circle cx="28" cy="28" r="2" fill="currentColor" />
          <path d="M34 34l12 12" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 2: // LLM Gateway
      return (
        <svg
          className="w-16 h-16 text-sage-500/70"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M32 12a10 10 0 018.6 5.1 6 6 0 016.9 8.2A5 5 0 0145 32H19a5 5 0 01-2.5-6.7 6 6 0 016.9-8.2A10 10 0 0132 12z"
            strokeOpacity="0.3"
          />
          <path d="M32 32v6M24 38h16M24 38v4M40 38v4" strokeOpacity="0.4" />
          <rect x="18" y="42" width="12" height="8" rx="1" />
          <rect x="34" y="42" width="12" height="8" rx="1" />
          <circle cx="21" cy="46" r="0.75" fill="currentColor" />
          <circle cx="37" cy="46" r="0.75" fill="currentColor" />
          <line x1="24" y1="46" x2="28" y2="46" strokeOpacity="0.4" />
          <line x1="40" y1="46" x2="44" y2="46" strokeOpacity="0.4" />
        </svg>
      );
    case 3: // Trading Engine
      return (
        <svg
          className="w-16 h-16 text-sage-500/70"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <line x1="20" y1="16" x2="20" y2="44" strokeOpacity="0.3" />
          <rect x="16" y="24" width="8" height="12" rx="1" fill="currentColor" fillOpacity="0.1" />
          <line x1="32" y1="20" x2="32" y2="48" strokeOpacity="0.3" />
          <rect x="28" y="26" width="8" height="16" rx="1" fill="currentColor" fillOpacity="0.15" />
          <line x1="44" y1="10" x2="44" y2="38" strokeOpacity="0.3" />
          <rect x="40" y="14" width="8" height="18" rx="1" fill="currentColor" fillOpacity="0.15" />
          <path d="M12 40l10-8 12 10 14-22" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="48" cy="20" r="2.5" fill="currentColor" />
        </svg>
      );
    case 4: // Cadence Mart
      return (
        <svg
          className="w-16 h-16 text-sage-500/70"
          viewBox="0 0 64 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M14 18h40l-4 20H18L14 18z" strokeWidth="1.8" />
          <path d="M8 12h6l4 26" strokeLinecap="round" strokeWidth="1.8" />
          <path d="M18 38h24" strokeLinecap="round" />
          <circle cx="22" cy="48" r="4" strokeWidth="1.8" />
          <circle cx="38" cy="48" r="4" strokeWidth="1.8" />
          <circle cx="22" cy="48" r="1.5" fill="currentColor" />
          <circle cx="38" cy="48" r="1.5" fill="currentColor" />
        </svg>
      );
    default:
      return <span>🚀</span>;
  }
};

const Projects = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredProjects = projects.filter((project) => {
    if (selectedFilter === 'All') return true;
    if (selectedFilter === 'Full Stack') return project.category === 'fullstack';
    if (selectedFilter === 'AI/ML') return project.category === 'aiml';
    if (selectedFilter === 'Backend') return project.category === 'backend';
    return false;
  });

  return (
    <section
      id="projects"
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
            · Portfolio ·
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="section-title"
          >
            My <span className="section-title-accent">Projects</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="section-subtitle"
          >
            {
              "Here are some of the projects I've built, showcasing my skills in full-stack development and AI/ML."
            }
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
                    layoutId="projects-filter-pill"
                    className="absolute inset-0 bg-sage-600 dark:bg-sage-700 rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {filter === 'All' ? 'All Projects' : filter}
              </button>
            );
          })}
        </div>

        {/* Dynamic Display Grid */}
        <AnimatePresence mode="wait">
          {selectedFilter === 'Tools' ? (
            <motion.div
              key="tools-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {toolsData.map((category) => (
                <motion.div
                  key={category.id}
                  variants={toolCardVariants}
                  className={`bg-white dark:bg-ivory-900/60 border border-sage-100/70 dark:border-sage-900/60 rounded-2xl p-6 shadow-[0_4px_20px_-4px_rgba(95,113,97,0.03)] hover:shadow-[0_8px_30px_-6px_rgba(95,113,97,0.08)] transition-all duration-500 flex flex-col justify-between group ${
                    category.id === 'aiml' ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-sage-50 dark:bg-sage-950 flex items-center justify-center border border-sage-100 dark:border-sage-900/60">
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
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: techIdx * 0.04 }}
                          className="flex flex-col items-center gap-1.5 w-16"
                        >
                          <div className="w-14 h-14 bg-white dark:bg-gray-800 border border-sage-100/70 dark:border-sage-900/40 rounded-xl flex items-center justify-center shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-sage-300/50 transition-all duration-300 group/logo">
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
            </motion.div>
          ) : (
            <motion.div
              key="projects-grid"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  variants={cardVariants}
                  className="flex flex-col sm:flex-row bg-white dark:bg-ivory-900/60 border border-sage-100/70 dark:border-sage-900/60 rounded-2xl overflow-hidden shadow-[0_4px_20px_-4px_rgba(95,113,97,0.04)] hover:shadow-[0_16px_50px_-10px_rgba(95,113,97,0.12)] hover:-translate-y-1.5 hover:border-sage-200/60 dark:hover:border-sage-700/40 transition-all duration-500 group"
                >
                  {/* Left Side: Illustration */}
                  <div className="w-full sm:w-[170px] min-h-[170px] bg-gradient-to-br from-ivory-50 to-sage-50/30 dark:from-sage-950/20 dark:to-sage-900/10 flex items-center justify-center border-b sm:border-b-0 sm:border-r border-sage-100/50 dark:border-sage-900/40 shrink-0">
                    <div className="group-hover:scale-110 group-hover:rotate-[-2deg] transition-all duration-500">
                      <ProjectIllustration id={project.id} />
                    </div>
                  </div>

                  {/* Right Side: Content */}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-wider bg-sage-50/50 dark:bg-sage-950/50 text-sage-600 dark:text-[#a3b899] border border-sage-100/40 dark:border-sage-900/30 rounded-full font-inter">
                          {categories[project.id] || 'Development'}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white leading-snug">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 font-inter leading-relaxed">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 pt-1 font-inter">
                        {project.features.slice(0, 2).map((feature, idx) => (
                          <li
                            key={idx}
                            className="text-xs text-gray-600 dark:text-gray-300 flex items-start gap-2"
                          >
                            <svg
                              className="w-3.5 h-3.5 text-sage-500 mt-0.5 shrink-0"
                              viewBox="0 0 20 20"
                              fill="currentColor"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                clipRule="evenodd"
                              />
                            </svg>
                            <span className="leading-snug">{feature}</span>
                          </li>
                        ))}
                        {project.features.length > 2 && (
                          <li className="text-[10px] text-gray-400 dark:text-gray-500 pl-5 font-medium italic">
                            + {project.features.length - 2} more feature
                          </li>
                        )}
                      </ul>
                    </div>

                    <div className="mt-5 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 4).map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-sage-50 dark:bg-sage-950/60 text-sage-600 dark:text-[#a3b899] text-[10px] font-medium border border-sage-100/50 dark:border-sage-900/30 rounded-full font-inter leading-none"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 4 && (
                          <span className="px-2 py-0.5 bg-sage-50 dark:bg-sage-950/60 text-sage-500 text-[10px] font-medium border border-dashed border-sage-200/50 dark:border-sage-900/30 rounded-full font-inter leading-none">
                            +{project.tech.length - 4}
                          </span>
                        )}
                      </div>

                      <div className="flex gap-4 pt-3 border-t border-gray-100 dark:border-gray-900/40">
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-sage-600 dark:text-gray-400 dark:hover:text-[#a3b899] transition-all duration-300 font-inter group/btn"
                          >
                            <FaGithub className="text-sm transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:rotate-[-8deg]" />
                            Code
                          </a>
                        )}
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-600 hover:text-sage-700 dark:text-[#a3b899] dark:hover:text-sage-400 transition-all duration-300 font-inter group/btn"
                          >
                            <FaExternalLinkAlt className="text-[10px] transition-transform duration-300 group-hover/btn:scale-110 group-hover/btn:-translate-y-0.5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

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
                Interested in collaborating?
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
              className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1"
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

export default Projects;
