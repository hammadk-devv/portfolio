// src/components/Footer.jsx
import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { socialLinks } from '../constants/social';

/**
 * Footer component with social links and copyright
 * @returns {JSX.Element} Page footer
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={socialLinks.github.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-sage-500 dark:hover:text-[#a3b899] transition-all duration-300 hover:-translate-y-0.5"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>
            <a
              href={socialLinks.linkedin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 dark:text-gray-400 hover:text-sage-500 dark:hover:text-[#a3b899] transition-all duration-300 hover:-translate-y-0.5"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
            <a
              href={socialLinks.email.url}
              className="text-gray-600 dark:text-gray-400 hover:text-sage-500 dark:hover:text-[#a3b899] transition-all duration-300 hover:-translate-y-0.5"
              aria-label="Email"
            >
              <FaEnvelope size={20} />
            </a>
          </div>

          {/* Copyright */}
          <p className="text-sm text-gray-500 dark:text-gray-400 text-center font-inter">
            &copy; {currentYear} Hammad Khan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
