import { motion } from 'framer-motion';
import { FiSun, FiMoon } from 'react-icons/fi';
import { useTheme } from '../hooks/useTheme';

/**
 * ThemeToggle component - Switches between light and dark mode
 * @returns {JSX.Element} Theme toggle button with animation
 */
const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-14 h-8 rounded-full bg-gray-200 dark:bg-gray-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      whileTap={{ scale: 0.9 }}
      initial={false}
      animate={{
        backgroundColor: isDark ? '#374151' : '#e5e7eb',
      }}
    >
      {/* Toggle Thumb */}
      <motion.div
        className="absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-md flex items-center justify-center"
        layout
        transition={{
          type: 'spring',
          stiffness: 700,
          damping: 30,
        }}
        animate={{
          x: isDark ? 24 : 0,
          backgroundColor: isDark ? '#1f2937' : '#ffffff',
        }}
      >
        {/* Icon inside thumb */}
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 360 : 0,
            scale: isDark ? 1 : 1,
          }}
          transition={{ duration: 0.3 }}
        >
          {isDark ? (
            <FiMoon className="w-3.5 h-3.5 text-yellow-400" />
          ) : (
            <FiSun className="w-3.5 h-3.5 text-yellow-500" />
          )}
        </motion.div>
      </motion.div>

      {/* Background glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0 pointer-events-none"
        animate={{
          opacity: isDark ? 0.2 : 0,
          boxShadow: isDark
            ? '0 0 20px rgba(59, 130, 246, 0.3)'
            : '0 0 20px rgba(251, 191, 36, 0.3)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.button>
  );
};

export default ThemeToggle;
