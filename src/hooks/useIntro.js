import { createContext, useContext } from 'react';

/** `true` once the preloader has handed over to the page. */
export const IntroContext = createContext(true);
export const useIntro = () => useContext(IntroContext);
