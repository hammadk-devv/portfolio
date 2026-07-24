// src/components/TechIcon.jsx
import React from 'react';
import {
  SiPython,
  SiJavascript,
  SiCplusplus,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiNeo4J,
  SiVisualstudiocode,
  SiGithub,
  SiGit,
  SiDocker,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiOpencv,
  SiJupyter,
} from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';

/**
 * Reusable Technology Icon component rendering crisp vector logos with authentic brand colors.
 */
const TechIcon = ({ name, size = 30 }) => {
  const iconName = name.toLowerCase();

  switch (iconName) {
    case 'python':
      return <SiPython size={size} style={{ color: '#3776AB' }} className="shrink-0" />;
    case 'javascript':
      return (
        <SiJavascript
          size={size}
          style={{ color: '#F7DF1E' }}
          className="shrink-0 rounded-sm bg-black"
        />
      );
    case 'java':
      return <FaJava size={size} style={{ color: '#E76F51' }} className="shrink-0" />;
    case 'c++':
      return <SiCplusplus size={size} style={{ color: '#00599C' }} className="shrink-0" />;
    case 'sql':
      return <FaDatabase size={size} style={{ color: '#00758F' }} className="shrink-0" />;
    case 'react':
      return (
        <SiReact
          size={size}
          style={{ color: '#61DAFB' }}
          className="shrink-0 animate-[spin_20s_linear_infinite]"
        />
      );
    case 'next.js':
      return <SiNextdotjs size={size} className="text-black dark:text-white shrink-0" />;
    case 'node.js':
      return <SiNodedotjs size={size} style={{ color: '#339933' }} className="shrink-0" />;
    case 'express.js':
      return <SiExpress size={size} className="text-black dark:text-white shrink-0" />;
    case 'tailwind css':
      return <SiTailwindcss size={size} style={{ color: '#38BDF8' }} className="shrink-0" />;
    case 'mongodb':
      return <SiMongodb size={size} style={{ color: '#47A248' }} className="shrink-0" />;
    case 'postgresql':
      return <SiPostgresql size={size} style={{ color: '#336791' }} className="shrink-0" />;
    case 'mysql':
      return <SiMysql size={size} style={{ color: '#00758F' }} className="shrink-0" />;
    case 'neo4j':
      return <SiNeo4J size={size} style={{ color: '#008CC1' }} className="shrink-0" />;
    case 'vs code':
      return <SiVisualstudiocode size={size} style={{ color: '#007ACC' }} className="shrink-0" />;
    case 'github':
      return <SiGithub size={size} className="text-[#181717] dark:text-white shrink-0" />;
    case 'git':
      return <SiGit size={size} style={{ color: '#F05032' }} className="shrink-0" />;
    case 'docker':
      return <SiDocker size={size} style={{ color: '#2496ED' }} className="shrink-0" />;
    case 'tensorflow':
      return <SiTensorflow size={size} style={{ color: '#FF6F00' }} className="shrink-0" />;
    case 'pytorch':
      return <SiPytorch size={size} style={{ color: '#EE4C2C' }} className="shrink-0" />;
    case 'scikit-learn':
      return <SiScikitlearn size={size} style={{ color: '#F89938' }} className="shrink-0" />;
    case 'pandas':
      return (
        <SiPandas
          size={size}
          style={{ color: '#150458' }}
          className="shrink-0 dark:text-[#7d6bb8]"
        />
      );
    case 'numpy':
      return <SiNumpy size={size} style={{ color: '#013243' }} className="shrink-0" />;
    case 'opencv':
      return <SiOpencv size={size} style={{ color: '#5C3EE6' }} className="shrink-0" />;
    case 'matplotlib':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="shrink-0">
          <circle cx="12" cy="12" r="11" fill="#11557c" />
          <path
            d="M6 18l4-8 4 5 5-9"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="10" r="1.5" fill="#f89820" />
          <circle cx="14" cy="15" r="1.5" fill="#f89820" />
        </svg>
      );
    case 'jupyter':
      return <SiJupyter size={size} style={{ color: '#F37626' }} className="shrink-0" />;
    default:
      return <span>🔧</span>;
  }
};

export default TechIcon;
