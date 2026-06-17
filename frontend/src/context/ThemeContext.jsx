import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

const ThemeContext = createContext();

const COLOR_PALETTES = {
  indigo: {
    primary: '#6366F1',
    primaryHover: '#4F46E5',
    accent: '#8B5CF6',
    accentHover: '#7C3AED',
    secondary: '#06B6D4',
  },
  violet: {
    primary: '#8B5CF6',
    primaryHover: '#7C3AED',
    accent: '#6366F1',
    accentHover: '#4F46E5',
    secondary: '#06B6D4',
  },
  emerald: {
    primary: '#10B981',
    primaryHover: '#059669',
    accent: '#34D399',
    accentHover: '#059669',
    secondary: '#6366F1',
  },
  sky: {
    primary: '#0EA5E9',
    primaryHover: '#0284C7',
    accent: '#38BDF8',
    accentHover: '#0EA5E9',
    secondary: '#8B5CF6',
  },
  rose: {
    primary: '#F43F5E',
    primaryHover: '#E11D48',
    accent: '#FB7185',
    accentHover: '#F43F5E',
    secondary: '#6366F1',
  },
  amber: {
    primary: '#F59E0B',
    primaryHover: '#D97706',
    accent: '#FBBF24',
    accentHover: '#F59E0B',
    secondary: '#6366F1',
  },
};

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  const [color, setColorState] = useState(() => {
    return localStorage.getItem('theme-color') || 'indigo';
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-color', color);
    localStorage.setItem('theme-color', color);
  }, [color]);

  const setTheme = useCallback((t) => setThemeState(t), []);
  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);
  const setColor = useCallback((c) => setColorState(c), []);

  return (
    <ThemeContext.Provider value={{ theme, color, setTheme, toggleTheme, setColor, palettes: COLOR_PALETTES }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
