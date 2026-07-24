// src/components/Jarvis/messages.js
// Context-aware messages keyed by section id

export const SECTION_MESSAGES = {
  hero: {
    id: 'hero',
    text: "Hey there! I'm Jarvis. I'll be your guide through this portfolio.",
    animation: 'wave',
  },
  experience: {
    id: 'experience',
    text: "He doesn't have a resume full of years yet, but he does have a mind full of solutions.",
    animation: 'point',
  },
  projects: {
    id: 'projects',
    text: 'Trust me... he creates exceptional projects.',
    animation: 'nod',
  },
  contact: {
    id: 'contact',
    text: "Feel free to contact him. He's great at communication and always happy to discuss new opportunities.",
    animation: 'wave',
  },
  tools: {
    id: 'tools',
    text: 'These are the technologies he uses to turn ideas into reality.',
    animation: 'scan',
  },
};

// Ordered list of sections on the home page for the observer
export const HOME_SECTIONS = ['hero', 'experience', 'projects', 'contact'];

// Route → section message mapping for standalone pages
export const ROUTE_MESSAGES = {
  '/tools': SECTION_MESSAGES.tools,
  '/projects': SECTION_MESSAGES.projects,
  '/contact': SECTION_MESSAGES.contact,
};
