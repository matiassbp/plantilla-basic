
import Header from './components/Header';
import Hero from './components/Hero';
import Authority from './components/Authority';
import Services from './components/Services';
import Differentials from './components/Differentials';
import Testimonials from './components/Testimonials';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';

import React, { useState, useMemo, useEffect } from 'react';
import { ThemeProvider, CssBaseline, useMediaQuery } from '@mui/material';
import getTheme from './theme/theme';
import { ColorModeContext } from './theme/ColorModeContext';

function App() {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mode, setMode] = useState<'light' | 'dark'>(prefersDarkMode ? 'dark' : 'light');

  // Update mode if system preference changes and user hasn't manually overridden yet (optional, but good for first load if we cared about persistence)
  // For now, let's just stick to simple toggle or system default on load.
  // Actually, let's initialize state with system preference.

  useEffect(() => {
    setMode(prefersDarkMode ? 'dark' : 'light');
  }, [prefersDarkMode]);

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
      mode, // Export mode so components can use it
    }),
    [mode],
  );

  const theme = useMemo(() => getTheme(mode), [mode]);

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Header />
        <Hero />
        <Authority />
        <Services />
        <Differentials />
        <Testimonials />
        <FinalCTA />
        <Contact />
        <Footer />
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

export default App;
